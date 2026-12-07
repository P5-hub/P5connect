import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { fieldKeys } from '@/lib/helpers/productPriceImport';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const fail=(error:string,status=400)=>NextResponse.json({error},{status});
async function context(req:NextRequest){
 const client=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>req.cookies.getAll(),setAll(){}}});
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user)return {response:fail('unauthenticated',401)} as const;
 if(!['admin','superadmin'].includes(user.app_metadata?.role))return {response:fail('forbidden',403)} as const;
 return {user,admin:createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{autoRefreshToken:false,persistSession:false}})} as const;
}
const columns='id,name,brand,sheet_name,header_row,column_mapping,import_options,active,updated_at';
export async function GET(req:NextRequest){try{
 const c=await context(req);if('response' in c)return c.response;
 const code=String(req.nextUrl.searchParams.get('distributor')??'ep');if(!['ep','alltron','engelb','semi'].includes(code))return fail('invalid_distributor');
 const {data:ep,error:de}=await c.admin.from('distributors').select('id').eq('code',code).eq('active',true).single();if(de||!ep)return fail('invalid_distributor',409);
 const {data,error}=await c.admin.from('product_price_import_profiles').select(columns).eq('distributor_id',ep.id).order('name').limit(500);
 if(error)return fail('database_error',500);return NextResponse.json({profiles:data??[]});
}catch{return fail('profile_error',500);}}
export async function POST(req:NextRequest){try{
 const c=await context(req);if('response' in c)return c.response;
 const b=await req.json();if(!b||typeof b!=='object')return fail('invalid_profile');
 const code=String(b.distributor??'ep');if(!['ep','alltron','engelb','semi'].includes(code))return fail('invalid_distributor');
 const {data:ep,error:de}=await c.admin.from('distributors').select('id').eq('code',code).eq('active',true).single();if(de||!ep)return fail('invalid_distributor',409);
 if(b.id!=null&& (typeof b.id!=='string'||! /^[0-9a-f-]{36}$/i.test(b.id)))return fail('invalid_profile');
 if(b.action==='deactivate'||b.action==='activate'){
  if(!b.id||typeof b.updated_at!=='string')return fail('invalid_profile');
  const {data,error}=await c.admin.from('product_price_import_profiles').update({active:b.action==='activate'}).eq('id',b.id).eq('distributor_id',ep.id).eq('updated_at',b.updated_at).select(columns).maybeSingle();
  if(error||!data)return fail('profile_conflict',409);return NextResponse.json({profile:data});
 }
 if(b.action!=='save'||typeof b.name!=='string'||!b.name.trim()||b.name.length>120||!['Sony','BRAVIA'].includes(b.brand)||typeof b.sheet_name!=='string'||!b.sheet_name.trim()||b.sheet_name.length>100||!Number.isInteger(b.header_row)||b.header_row<1||b.header_row>1000)return fail('invalid_profile');
 const m=b.column_mapping,o=b.import_options;
 if(!m||typeof m!=='object'||Array.isArray(m)||!o||typeof o!=='object'||typeof o.update_prices!=='boolean'||typeof o.update_master_data!=='boolean'||typeof o.allow_name_changes!=='boolean'||(!o.update_prices&&!o.update_master_data)||(o.allow_name_changes&&!o.update_master_data))return fail('invalid_profile');
 const keys=Object.keys(m);if(!keys.includes('ean')||keys.some(k=>!fieldKeys.includes(k as typeof fieldKeys[number])||typeof m[k]!=='string'||!m[k].trim()||m[k].length>300)||new Set(Object.values(m)).size!==keys.length)return fail('invalid_profile');
 const values={name:b.name.trim(),brand:b.brand,sheet_name:b.sheet_name,header_row:b.header_row,column_mapping:m,import_options:{update_prices:o.update_prices,update_master_data:o.update_master_data,allow_name_changes:o.allow_name_changes},currency:'CHF',vat_included:null,vrg_included:code==='ep'?false:null,suisa_included:code==='ep'?false:null,pricing_rule:code==='ep'?'ep_formula':'manual'};
 if(b.id){if(typeof b.updated_at!=='string')return fail('invalid_profile');const {data,error}=await c.admin.from('product_price_import_profiles').update(values).eq('id',b.id).eq('distributor_id',ep.id).eq('updated_at',b.updated_at).select(columns).maybeSingle();if(error||!data)return fail('profile_conflict',409);return NextResponse.json({profile:data});}
 const {data,error}=await c.admin.from('product_price_import_profiles').insert({...values,distributor_id:ep.id,created_by:c.user.id}).select(columns).single();if(error||!data)return fail('profile_conflict',409);return NextResponse.json({profile:data});
}catch{return fail('profile_error',500);}}
