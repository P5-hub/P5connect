import { NextRequest, NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { POST as preview } from '../product-preview/route';
import type { Comparison } from '@/lib/helpers/productPriceImport';
export const runtime='nodejs';
const allowed=new Set(['retail_price','wholesale_price','contract_discount_percent','extra_discount_percent','normal_purchase_price','support_on_invoice','price_on_invoice','tactical_support','vrg','suisa','min_order_quantity']);
export async function POST(req:NextRequest){
 const fail=(error:string,status=400)=>NextResponse.json({error},{status});
 try{
 const client=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>req.cookies.getAll(),setAll(){}}});
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user)return fail('unauthenticated',401);
 if(!['admin','superadmin'].includes(user.app_metadata?.role))return fail('forbidden',403);
 const form=await req.formData(),file=form.get('file');
 const snapshot=String(form.get('snapshot')??''),requestId=String(form.get('request_id')??''),validFrom=String(form.get('valid_from')??''),ean=String(form.get('ean')??''),decision=String(form.get('decision')??'');
 if(!(file instanceof File)||file.size>3_000_000||!/^\d{13}$/.test(ean)||! /^[0-9a-f]{64}$/.test(snapshot)||! /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId)||!['keep','calculate'].includes(decision)||form.get('distributor')!=='ep')return fail('invalid_commit');
 const admin=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{autoRefreshToken:false,persistSession:false}});
 const fileHash=createHash('sha256').update(Buffer.from(await file.arrayBuffer())).digest('hex');
 // Same request can safely return its original result even after prices changed.
 const {data:existing,error:lookupError}=await admin.from('product_price_imports').select('id,created_by,file_sha256,valid_from,status,metadata,updated_rows').eq('request_id',requestId).maybeSingle();
 if(lookupError)return fail('database_error',500);
 if(existing){const item=existing.metadata?.items?.[0];if(existing.created_by!==user.id||existing.file_sha256!==fileHash||existing.valid_from!==validFrom||existing.status!=='committed'||item?.ean!==ean||item?.dealer_price_decision!==decision||item?.snapshot!==snapshot)return fail('invalid_commit',409);return NextResponse.json({success:true,duplicate:true,import_id:existing.id,updated_rows:existing.updated_rows});}
 // Pilot uses automatic column mapping only; arbitrary manual mappings cannot be committed.
 const replay=new FormData();replay.append('file',file);
 const check=await preview(new NextRequest(req.url,{method:'POST',headers:{cookie:req.headers.get('cookie')??''},body:replay}));
 if(!check.ok)return fail('preview_error',409);
 const data=await check.json();
 if(!data.formula||data.needsMapping||data.snapshot!==snapshot)return fail('stale_preview',409);
 const month=(data.metadata as string[]).join(' ').match(/Gültig für:\s*(0[1-9]|1[0-2])-(\d{4})/i);
 if(!month||validFrom!==`${month[2]}-${month[1]}-01`)return fail('invalid_commit');
 const row=(data.rows as Comparison[]).find(r=>r.ean===ean);
 if(typeof data.timestamps?.[ean]!=='string'||!row||!['changed','same'].includes(row.status)||row.errors.length||row.warnings.some(w=>!['manual_price','missing_old_price'].includes(w))||row.calculatedDealerPrice===null||row.changes.some(c=>c.field!=='dealer_invoice_price'&&!allowed.has(c.field)))return fail('unsupported_row');
 const changes=Object.fromEntries(row.changes.filter(c=>allowed.has(c.field)).map(c=>[c.field,c.next]));
 if(!Object.keys(changes).length&&(decision==='keep'||row.existingDealerPrice===row.calculatedDealerPrice))return fail('unsupported_row');
 const {data:distributor,error:distError}=await admin.from('distributors').select('id').eq('code','ep').eq('active',true).single();
 if(distError||!distributor)return fail('database_error',500);
 const {data:result,error:rpcError}=await admin.rpc('commit_product_price_import',{p_request_id:requestId,p_distributor_id:distributor.id,p_file_name:file.name,p_file_sha256:fileHash,p_valid_from:validFrom,p_created_by:user.id,p_items:[{ean,excel_row:row.rowNumber,expected_updated_at:data.timestamps[ean],dealer_price_decision:decision,changes,snapshot}]});
 if(rpcError){console.error('Product price commit:',rpcError.code);return fail('commit_failed',409);}
 return NextResponse.json(result);
 }catch(e){console.error('Product price commit:',e instanceof Error?e.name:'unknown');return fail('commit_failed',500);}
}
