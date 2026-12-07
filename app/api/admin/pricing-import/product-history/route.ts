import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const date = /^\d{4}-\d{2}-\d{2}$/;
const batchFields = 'id,distributor_id,file_name,valid_from,currency,status,selected_rows,updated_rows,inserted_rows,skipped_rows,created_by,created_at,committed_at';
type ImportKind = 'prices'|'master'|'combined'|'new'|'mixed'|'unknown'|'restore';
function importKind(metadata:unknown):ImportKind {
 if(typeof (metadata as {restore_source_id?:unknown}|null)?.restore_source_id==='string')return 'restore';
 const items=(metadata as {items?:unknown[]}|null)?.items;
 if(!Array.isArray(items)||!items.length)return 'unknown';
 let prices=false,master=false,created=false,updated=false;
 for(const raw of items){
  if(!raw||typeof raw!=='object')return 'unknown';
  const item=raw as {action?:string;update_prices?:boolean;master_changes?:Record<string,unknown>};
  if(item.action==='insert'){created=true;continue;}
  if(item.action&&item.action!=='update')return 'unknown';
  updated=true;prices ||= item.update_prices!==false;
  master ||= !!item.master_changes && Object.keys(item.master_changes).length>0;
 }
 return created?(updated?'mixed':'new'):prices&&master?'combined':prices?'prices':master?'master':'unknown';
}
const headers = {'Cache-Control':'private, no-store'};
// Zurich calendar dates, including DST. End date is exclusive next local midnight.
function midnight(s:string){
 const d=new Date(s+'T00:00:00Z');
 if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==s)throw Error('invalid_filter');
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',timeZoneName:'longOffset'}).formatToParts(d);
 const offset=parts.find(p=>p.type==='timeZoneName')?.value.replace('GMT','')||'+00:00';
 return new Date(s+'T00:00:00'+offset).toISOString();
}
export async function GET(req:NextRequest){
 const fail=(error:string,status=400)=>NextResponse.json({error},{status,headers});
 try{
 const client=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>req.cookies.getAll(),setAll(){}}});
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user)return fail('unauthenticated',401);
 if(!['admin','superadmin'].includes(user.app_metadata?.role))return fail('forbidden',403);
 const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{autoRefreshToken:false,persistSession:false}});
 const q=req.nextUrl.searchParams, mode=q.get('mode')||'imports', distributor=q.get('distributor')||'', actor=q.get('actor')||'', from=q.get('from')||'', to=q.get('to')||'', batch=q.get('batch')||'', search=(q.get('search')||'').trim();
 const page=Number(q.get('page')||'0'), size=Number(q.get('size')||'25');
 if(!['imports','items'].includes(mode)||!Number.isInteger(page)||page<0||page>10000||!Number.isInteger(size)||size<1||size>100||[distributor,actor,batch].some(x=>x&&!uuid.test(x))||[from,to].some(x=>x&&!date.test(x))||(from&&to&&from>to)||(mode==='imports'&&(batch||search))||search.length>80||(search&&!/^[A-Za-z0-9 ._/-]+$/.test(search)))return fail('invalid_filter');
 let start='',end='';try{if(from)start=midnight(from);if(to){midnight(to);const next=new Date(to+'T00:00:00Z');next.setUTCDate(next.getUTCDate()+1);end=midnight(next.toISOString().slice(0,10));}}catch{return fail('invalid_filter');}
 const {data:distributors,error:de}=await db.from('distributors').select('id,name,code').order('name');if(de)return fail('database_error',500);
 const prefix=mode==='items'?'batch.':'';
 let result;
 let summary:{imports:number;updated:number;inserted:number}|null=null;
 if(mode==='imports'){
  let query=db.from('product_price_imports').select(batchFields,{count:'exact'});
  if(distributor)query=query.eq('distributor_id',distributor);if(actor)query=query.eq('created_by',actor);if(start)query=query.gte('created_at',start);if(end)query=query.lt('created_at',end);
  result=await query.order('created_at',{ascending:false}).order('id',{ascending:false}).range(page*size,page*size+size-1);
  if(!result.error && size<=25 && (result.count??0)<=5000){
   const expected=result.count??0;let updated=0,inserted=0,seen=0;
   for(let offset=0;offset<expected;offset+=500){
    let k=db.from('product_price_imports').select('id,updated_rows,inserted_rows,status');
    if(distributor)k=k.eq('distributor_id',distributor);if(actor)k=k.eq('created_by',actor);if(start)k=k.gte('created_at',start);if(end)k=k.lt('created_at',end);
    const r=await k.order('id').range(offset,offset+499);if(r.error)return fail('database_error',500);
    for(const b of r.data??[]){seen++;if(b.status==='committed'){updated+=b.updated_rows;inserted+=b.inserted_rows;}}
   }
   if(seen===expected)summary={imports:expected,updated,inserted};
  }

 }else{
  let query=db.from('product_price_import_items').select(`id,import_id,product_id,ean,excel_row,action,old_values,new_values,dealer_price_decision,created_at,product:products(product_name,sony_article),batch:product_price_imports!inner(${batchFields})`,{count:'exact'});
  if(distributor)query=query.eq(prefix+'distributor_id',distributor);if(actor)query=query.eq(prefix+'created_by',actor);if(start)query=query.gte(prefix+'created_at',start);if(end)query=query.lt(prefix+'created_at',end);if(batch)query=query.eq('import_id',batch);
  if(search){
   // Restrict the input grammar before interpolating PostgREST OR clauses.
   const pattern='*'+search.replace(/_/g,'\\_')+'*';
   const {data:products,error:pe}=await db.from('products').select('product_id').or(`product_name.ilike.${pattern},sony_article.ilike.${pattern}`).limit(101);
   if(pe)return fail('database_error',500);if((products?.length||0)>100)return fail('search_too_broad');
   const ids=(products||[]).map(p=>p.product_id).filter(Number.isSafeInteger);
   const terms=[`ean.ilike.${pattern}`,`old_values->>product_name.ilike.${pattern}`,`new_values->>product_name.ilike.${pattern}`,`old_values->>sony_article.ilike.${pattern}`,`new_values->>sony_article.ilike.${pattern}`];if(ids.length)terms.push(`product_id.in.(${ids.join(',')})`);
   query=query.or(terms.join(','));
  }
  result=await query.order('created_at',{ascending:false}).order('id',{ascending:false}).range(page*size,page*size+size-1);
 }
 if(result.error){console.error('Product import history:',result.error.code);return fail('database_error',500);}
 const rows=(result.data||[]) as unknown as Record<string,unknown>[];
 // Resolve import types without returning raw metadata to the client.
 const batchIds=[...new Set(rows.map(r=>mode==='imports'?r.id:(r.batch as {id?:string}|null)?.id).filter((x):x is string=>typeof x==='string'))];
 const kinds:Record<string,ImportKind>={};
 if(batchIds.length){const k=await db.from('product_price_imports').select('id,metadata').in('id',batchIds);if(k.error)return fail('database_error',500);for(const b of k.data??[])kinds[b.id]=importKind(b.metadata);}
 // Populate the selector from historical imports, not the entire auth directory.
 const actors=new Set<string>(rows.map(r=>{const x=r as {created_by?:string|null;batch?:{created_by?:string|null}};return x.created_by??x.batch?.created_by;}).filter((x):x is string=>typeof x==='string'));

 let actorListComplete=true;
 if(size<=25){
  for(let offset=0;offset<5000;offset+=500){
   const a=await db.from('product_price_imports').select('created_by,id').not('created_by','is',null).order('id').range(offset,offset+499);
   if(a.error)return fail('database_error',500);
   for(const r of a.data??[])if(r.created_by)actors.add(r.created_by);
   if((a.data?.length??0)<500)break;
   if(offset===4500)actorListComplete=false;
  }
 }
 const users:Record<string,string>={};
 const actorIds=[...actors];
 if(actorIds.length>200)actorListComplete=false;
 for(const id of actorIds)users[id]=id;
 const resolvedActorIds=actorIds.slice(0,200);
 if(size<=25){for(let i=0;i<resolvedActorIds.length;i+=5)await Promise.all(resolvedActorIds.slice(i,i+5).map(async id=>{users[id]=id;try{const {data,error}=await db.auth.admin.getUserById(id);if(!error&&data.user?.email)users[id]=data.user.email;}catch{/* UUID fallback */}}));}
 return NextResponse.json({rows,total:result.count??0,distributors:distributors||[],users,kinds,summary,actorListComplete},{headers});
 }catch(e){console.error('Product import history:',e instanceof Error?e.name:'unknown');return fail('database_error',500);}
}
