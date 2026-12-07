import { NextRequest, NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { POST as preview } from '../product-preview/route';
import { existingProductPayload, newProductPayload, maxCommitItems, type Comparison, type CommitDecision } from '@/lib/helpers/productPriceImport';
export const runtime='nodejs';
type Selection={ean:string;decision:CommitDecision};
export async function POST(req:NextRequest){
 const fail=(error:string,status=400)=>NextResponse.json({error},{status});
 try{
 const client=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>req.cookies.getAll(),setAll(){}}});
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user)return fail('unauthenticated',401);
 if(!['admin','superadmin'].includes(user.app_metadata?.role))return fail('forbidden',403);
 const form=await req.formData(),file=form.get('file');
 const snapshot=String(form.get('snapshot')??''),requestId=String(form.get('request_id')??''),validFrom=String(form.get('valid_from')??'');
 const flags=['prices','master','names'].map(k=>form.get(k));
 if(flags.some(v=>v!=='true'&&v!=='false'))return fail('invalid_commit');
 const options={prices:flags[0]==='true',master:flags[1]==='true',names:flags[2]==='true'};
 if((!options.prices&&!options.master)||(options.names&&!options.master))return fail('invalid_commit');
 const brand=String(form.get('brand')??'Sony');if(!['Sony','BRAVIA'].includes(brand))return fail('invalid_commit');
 let raw:unknown;try{raw=JSON.parse(String(form.get('selection')??''));}catch{return fail('invalid_commit');}
 if(!Array.isArray(raw)||raw.length<1||raw.length>maxCommitItems||raw.some(x=>!x||typeof x.ean!=='string'||!/^\d{13}$/.test(x.ean)||!['keep','calculate'].includes(x.decision)))return fail('invalid_commit');
 const selection:Selection[]=raw.map(x=>({ean:x.ean,decision:x.decision})).sort((a,b)=>a.ean.localeCompare(b.ean));
 if(new Set(selection.map(x=>x.ean)).size!==selection.length)return fail('invalid_commit');
 if(!(file instanceof File)||file.size>3_000_000||! /^[0-9a-f]{64}$/.test(snapshot)||! /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId)||form.get('distributor')!=='ep')return fail('invalid_commit');
 const admin=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{autoRefreshToken:false,persistSession:false}});
 const fileHash=createHash('sha256').update(Buffer.from(await file.arrayBuffer())).digest('hex');
 // Same request can safely return its original result even after prices changed.
 const {data:existing,error:lookupError}=await admin.from('product_price_imports').select('id,created_by,file_sha256,valid_from,status,metadata,updated_rows,inserted_rows').eq('request_id',requestId).maybeSingle();
 if(lookupError)return fail('database_error',500);
 if(existing){const items=existing.metadata?.items; if(existing.created_by!==user.id||existing.file_sha256!==fileHash||existing.valid_from!==validFrom||existing.status!=='committed'||!Array.isArray(items)||items.length!==selection.length||selection.some((x,i)=>items[i]?.ean!==x.ean||items[i]?.dealer_price_decision!==x.decision||items[i]?.snapshot!==snapshot||(items[i]?.options?.prices!==options.prices||items[i]?.options?.master!==options.master||items[i]?.options?.names!==options.names)||(items[i]?.action==='insert'&&items[i]?.new_product?.brand!==brand)))return fail('invalid_commit',409);return NextResponse.json({success:true,duplicate:true,import_id:existing.id,updated_rows:existing.updated_rows,inserted_rows:existing.inserted_rows});}
 const replay=new FormData();replay.append('file',file);replay.append('distributor','ep');const profileId=String(form.get('profile_id')??'');if(profileId)replay.append('profile_id',profileId);
 const check=await preview(new NextRequest(req.url,{method:'POST',headers:{cookie:req.headers.get('cookie')??''},body:replay}));
 if(!check.ok)return fail('preview_error',409);
 const data=await check.json();
 if(!data.formula||data.needsMapping||data.snapshot!==snapshot)return fail('stale_preview',409);
 const month=(data.metadata as string[]).join(' ').match(/Gültig für:\s*(0[1-9]|1[0-2])-(\d{4})/i);
 // A compensating correction may already have opened a newer price period.
 // The month start stays the default; today's date is also permitted for this month's list.
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const part=(key:string)=>parts.find(p=>p.type===key)?.value??'';
 const today=`${part('year')}-${part('month')}-${part('day')}`;
 if(!month||(validFrom!==`${month[2]}-${month[1]}-01`&&(validFrom!==today||today.slice(0,7)!==`${month[2]}-${month[1]}`)))return fail('invalid_commit');
 const rows=new Map((data.rows as Comparison[]).map(r=>[r.ean,r]));
 const items=[];
 for(const {ean,decision} of selection){
   const row=rows.get(ean);
   if(row?.status==='new'){
     const payload=newProductPayload(row,decision,brand);
     if(!options.prices||!payload||data.timestamps?.[ean]!=null)return fail(`unsupported_row: ${ean}`,409);
     items.push({ean,excel_row:row.rowNumber,dealer_price_decision:decision,snapshot,options,profile_id:data.profileId??null,profile_revision:data.profileRevision??null,...payload});
     continue;
   }
   const payload=row?existingProductPayload(row,decision,options):null;
   if(!row||!payload||typeof data.timestamps?.[ean]!=='string')return fail(`unsupported_row: ${ean}`,409);
   items.push({ean,excel_row:row.rowNumber,expected_updated_at:data.timestamps[ean],dealer_price_decision:decision,snapshot,options,profile_id:data.profileId??null,profile_revision:data.profileRevision??null,...payload});
 }
 const {data:distributor,error:distError}=await admin.from('distributors').select('id').eq('code','ep').eq('active',true).single();
 if(distError||!distributor)return fail('database_error',500);
 const {data:result,error:rpcError}=await admin.rpc('commit_product_price_import',{p_request_id:requestId,p_distributor_id:distributor.id,p_file_name:file.name,p_file_sha256:fileHash,p_valid_from:validFrom,p_created_by:user.id,p_items:items});
 if(rpcError){console.error('Product price commit:',rpcError.code);return fail('commit_failed',409);}
 return NextResponse.json(result);
 }catch(e){console.error('Product price commit:',e instanceof Error?e.name:'unknown');return fail('commit_failed',500);}
}
