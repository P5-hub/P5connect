import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const send=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'private, no-store'}});
function db(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});}
async function authorize(req:NextRequest){
 const auth=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>req.cookies.getAll(),setAll(){}}});
 const {data:{user},error}=await auth.auth.getUser();
 if(error||!user)return {failure:send({error:'unauthenticated'},401)};
 if(!['admin','superadmin'].includes(user.app_metadata?.role))return {failure:send({error:'forbidden'},403)};
 return {user};
}
export async function GET(req:NextRequest){
 try{
 const a=await authorize(req);if(!a.user)return a.failure!;
 const id=req.nextUrl.searchParams.get('batch')||'';
 if(!uuid.test(id))return send({error:'invalid_filter'},400);
 const r=await db().rpc('preview_product_price_restore_v82',{p_import_id:id});
 if(r.error){console.error('Restore preview',r.error.code);return send({error:'database_error'},500);}
 if(!r.data?.found)return send({error:'not_found'},404);
 return send(r.data);
 }catch{return send({error:'database_error'},500);}
}
export async function POST(req:NextRequest){
 try{
 const origin=req.headers.get('origin');
 // Browser writes must be same-origin; the service-role key never reaches the browser.
 if(!origin || !(origin===req.nextUrl.origin || new URL(origin).host===req.headers.get('host')) || ['cross-site','same-site'].includes(req.headers.get('sec-fetch-site')??''))return send({error:'forbidden'},403);
 const a=await authorize(req);if(!a.user)return a.failure!;
 if(!req.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return send({error:'invalid_request'},400);
 let raw:unknown;try{raw=await req.json();}catch{return send({error:'invalid_request'},400);}
 if(!raw||typeof raw!=='object')return send({error:'invalid_request'},400);
 const {batch,requestId,itemIds,confirmed}=raw as {batch?:unknown;requestId?:unknown;itemIds?:unknown;confirmed?:unknown};
 if(typeof batch!=='string'||!uuid.test(batch)||typeof requestId!=='string'||!uuid.test(requestId)||confirmed!==true||!Array.isArray(itemIds)||itemIds.length<1||itemIds.length>200||itemIds.some(id=>typeof id!=='number'||!Number.isSafeInteger(id)||id<=0)||new Set(itemIds).size!==itemIds.length)return send({error:'invalid_request'},400);
 const r=await db().rpc('commit_product_price_restore',{p_import_id:batch,p_request_id:requestId,p_created_by:a.user.id,p_item_ids:[...itemIds].sort((x,y)=>x-y)});
 if(r.error){console.error('Restore commit',r.error.code);return send({error:r.error.code==='P0001'?'restore_conflict':'database_error'},r.error.code==='P0001'?409:500);}
 if(r.data?.success!==true||typeof r.data?.import_id!=='string')return send({error:'database_error'},500);
 return send(r.data);
 }catch{return send({error:'database_error'},500);}
}
