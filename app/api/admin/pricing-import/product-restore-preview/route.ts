import {NextRequest,NextResponse} from 'next/server';
import {createServerClient} from '@supabase/ssr';
import {createClient} from '@supabase/supabase-js';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(req:NextRequest){
 const send=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'private, no-store'}});
 try{
 const auth=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>req.cookies.getAll(),setAll(){}}});
 const {data:{user},error}=await auth.auth.getUser();
 if(error||!user)return send({error:'unauthenticated'},401);
 if(!['admin','superadmin'].includes(user.app_metadata?.role))return send({error:'forbidden'},403);
 const id=req.nextUrl.searchParams.get('batch')||'';
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))return send({error:'invalid_filter'},400);
 const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});
 const r=await db.rpc('preview_product_price_restore',{p_import_id:id});
 if(r.error){console.error('Restore preview',r.error.code);return send({error:'database_error'},500);}
 if(!r.data?.found)return send({error:'not_found'},404);
 return send(r.data);
 }catch{return send({error:'database_error'},500);}
}
