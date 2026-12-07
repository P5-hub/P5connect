    import { createHash, createHmac } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import * as XLSX from 'xlsx';
import { autoMap, compareRows, importEanLookupKeys, reconcileImportEans, commitPriceFields, fieldKeys, fields, norm, resolveProfileMapping, parseValue, text, type Mapping, type SourceRow, type Product } from '@/lib/helpers/productPriceImport';
export const runtime='nodejs';
export async function POST(req:NextRequest){
 const fail=(error:string,status=400)=>NextResponse.json({error},{status});
 try{
 const userClient=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>req.cookies.getAll(),setAll(){}}});
 const {data:{user},error}=await userClient.auth.getUser();
 if(error||!user)return fail('unauthenticated',401);
 if(!['admin','superadmin'].includes(user.app_metadata?.role))return fail('forbidden',403);
 const form=await req.formData(),file=form.get('file');
 if(!(file instanceof File)||!/\.xlsx$/i.test(file.name)||file.size>3_000_000)return fail('invalid_file');
 const bytes=Buffer.from(await file.arrayBuffer()); const fileHash=createHash('sha256').update(bytes).digest('hex');
 const wb=XLSX.read(bytes,{type:'buffer',cellNF:true,cellFormula:false});
 const profileId=text(form.get('profile_id'));
 const distributorCode=text(form.get('distributor'))||'ep';
 if(!['ep','alltron','engelb','semi'].includes(distributorCode))return fail('invalid_distributor');
 const admin=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{autoRefreshToken:false,persistSession:false}});
 const {data:dist,error:de}=await admin.from('distributors').select('id,code,price_import_enabled,price_import_rule,price_import_sync_products').eq('code',distributorCode).eq('active',true).single();
 if(de||!dist)return fail('invalid_distributor',409);
 const isEp=distributorCode==='ep';
 let profile:null|{id:string;updated_at:string;sheet_name:string;header_row:number;column_mapping:Record<string,string>;brand:string}=null;
 if(profileId){
  if(!/^[0-9a-f-]{36}$/i.test(profileId)||form.get('mapping')||form.get('sheet')||form.get('header'))return fail('invalid_mapping');
  const {data:p,error:pe}=await admin.from('product_price_import_profiles').select('id,updated_at,sheet_name,header_row,column_mapping,brand').eq('id',profileId).eq('distributor_id',dist.id).eq('active',true).eq('currency','CHF').eq('pricing_rule',isEp?'ep_formula':'manual').is('vrg_included',isEp?false:null).is('suisa_included',isEp?false:null).is('vat_included',null).maybeSingle();
  if(pe||!p)return fail('invalid_profile',409);profile=p;
 }
 const sheetName=profile?.sheet_name||text(form.get('sheet'))||wb.SheetNames[0];const sheet=wb.Sheets[sheetName];if(!sheet||!sheet['!ref'])return fail('invalid_file');
 const range=XLSX.utils.decode_range(sheet['!ref']);if(range.e.r>20000||range.e.c>200)return fail('invalid_file');
 const rowAt=(r:number)=>Array.from({length:range.e.c+1},(_,c)=>sheet[XLSX.utils.encode_cell({r,c})]?.v??null);
 let header=-1;const requested=profile?String(profile.header_row):text(form.get('header'));if(requested){header=Number(requested)-1;if(!Number.isInteger(header)||header<0||header>range.e.r)return fail('invalid_header');}else{for(let r=0;r<=Math.min(99,range.e.r);r++){const m=autoMap(rowAt(r));if(m.ean!==undefined&&Object.keys(m).length>=3){header=r;break;}}}
 if(header<0)return NextResponse.json({needsMapping:true,sheets:wb.SheetNames,sheet:sheetName,header:1,headers:rowAt(0).map(text),mapping:{},rows:[],metadata:[],formula:false});
 const headers=rowAt(header).map(text);let mapping=autoMap(headers);
 if(form.get('mapping')){const raw=JSON.parse(String(form.get('mapping')));if(!raw||typeof raw!=='object'||Array.isArray(raw))return fail('invalid_mapping');mapping={};const seen=new Set<number>();for(const f of fieldKeys){if(raw[f]===undefined)continue;const n=raw[f];if(!Number.isInteger(n)||n<0||n>=headers.length||seen.has(n))return fail('invalid_mapping');mapping[f]=n;seen.add(n);}}
 if(profile){const resolved=resolveProfileMapping(headers,profile.column_mapping);if(!resolved){
  const saved=profile.column_mapping;
  const problems:string[]=[];
  const used=new Set<number>();
  if(!saved||typeof saved!=='object'||Array.isArray(saved))problems.push('invalid saved mapping object');
  else for(const [key,label] of Object.entries(saved)){
   const f=fieldKeys.find(k=>k===key);
   if(!f||typeof label!=='string'||!norm(label)){problems.push('invalid field: '+key);continue;}
   const hits=headers.map((h,i)=>norm(h)===norm(label)?i:-1).filter(i=>i>=0);
   if(hits.length!==1){problems.push(`${key}: ${label} (${hits.length} matches)`);continue;}
   if(used.has(hits[0]))problems.push('duplicate assignment: '+key);
   used.add(hits[0]);
   const owners=fieldKeys.filter(k=>[k,...fields[k]].some(a=>norm(a)===norm(label)));
   if(owners.length&&!owners.includes(f))problems.push('conflicting alias: '+key);
  }
  for(const f of fieldKeys){const aliases=[f,...fields[f]].map(norm);const hits=headers.filter(h=>aliases.includes(norm(h)));if(hits.length>1)problems.push('ambiguous header: '+f);if(mapping[f]!==undefined&&norm(headers[mapping[f]!])!==norm(saved?.[f]))problems.push('automatic mapping differs: '+f);}
  if(!saved?.ean||!saved?.price_on_invoice)problems.push('missing EAN/P3');
  return fail('profile_mapping_mismatch: '+(problems.join('; ')||'unclassified mapping mismatch'),409);
 }mapping=resolved;}
 const metadata=Array.from({length:header},(_,r)=>rowAt(r).map(text).filter(Boolean).join(' | ')).filter(Boolean);
 const meta=metadata.join('\n');const formula=isEp&&dist.price_import_enabled===true&&dist.price_import_rule==='ep_formula'&&dist.price_import_sync_products===true&&/Kunde:\s*CH EP Lager\b/i.test(meta)&&/CHF\b/i.test(meta)&&/vRB-Abgaben:\s*Nein/i.test(meta)&&/SUISA-Abgaben:\s*Nein/i.test(meta);
 const base={distributorCode,profileId:profile?.id??null,profileRevision:profile?.updated_at??null,sheets:wb.SheetNames,sheet:sheetName,header:header+1,headers,mapping,metadata,formula};
 if(mapping.ean===undefined)return NextResponse.json({...base,needsMapping:true,rows:[]});
 const source:SourceRow[]=[];
 for(let r=header+1;r<=range.e.r;r++){const vals=rowAt(r);if(!vals.some(v=>text(v)))continue;const row:SourceRow={rowNumber:r+1,values:{},warnings:[],errors:[]};for(const f of fieldKeys){const c=mapping[f];if(c===undefined)continue;const cell=sheet[XLSX.utils.encode_cell({r,c})];try{row.values[f]=parseValue(f,cell?.v,cell?.z??'');if(f==='ean'&&typeof cell?.v==='number'&&!Number.isSafeInteger(cell.v))row.errors.push('invalid_ean');if(cell?.t==='e')row.errors.push(f);}catch{row.errors.push(f);}}source.push(row);}
 if(source.length>5000)return fail('invalid_file');
 const eans=[...new Set(source.flatMap(r=>importEanLookupKeys(r.values.ean)))];const products:Product[]=[];
 for(let i=0;i<eans.length;i+=100){const {data,error}=await admin.from('products').select('product_id,product_name,active,updated_at,dealer_invoice_price,'+fieldKeys.join(',')).in('ean',eans.slice(i,i+100));if(error)return fail('database_error',500);products.push(...(data??[]) as unknown as Product[]);}
 reconcileImportEans(source,products);
 // Non-EP: use only the distributor's own currently effective prices.
 // Shared product fields identify the item, not its distributor price.
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const ownPrices=new Map<number,Record<string,unknown>>();
 if(!isEp){
  const ids=products.map(p=>p.product_id);
  for(let i=0;i<ids.length;i+=100){
   const {data,error}=await admin.from('distributor_product_prices').select('product_id,'+Array.from(commitPriceFields).join(',')+',dealer_invoice_price').eq('distributor_id',dist.id).in('product_id',ids.slice(i,i+100)).lte('valid_from',today).or(`valid_until.is.null,valid_until.gt.${today}`);
   if(error)return fail('database_error',500);
   for(const v of data??[]){const row=v as unknown as Record<string,unknown>;ownPrices.set(Number(row.product_id),row);}
  }
 }
 const comparisonProducts=isEp?products:products.map(p=>({...p,...Object.fromEntries([...commitPriceFields,'dealer_invoice_price'].map(f=>[f,ownPrices.get(p.product_id)?.[f]??null]))} as Product));
 const rows=compareRows(source,comparisonProducts,formula);
 if(!isEp){const byEan=new Map(products.map(p=>[p.ean,p]));for(const row of rows){const p=byEan.get(row.ean);row.changes=row.changes.filter(c=>commitPriceFields.has(c.field));if(p&&p.active===true&&!row.errors.length)row.status=row.changes.length?'changed':'same';row.distributorPriceMissing=!!p&&!ownPrices.has(p.product_id);}}

 const timestamps=Object.fromEntries(products.map(p=>[p.ean,p.updated_at]));
 const snapshot=createHmac('sha256',process.env.SUPABASE_SERVICE_ROLE_KEY!).update(JSON.stringify({user:user.id,distributorCode,fileHash,sheetName,header,mapping,profileId:profile?.id??null,profileRevision:profile?.updated_at??null,rows,timestamps:Object.entries(timestamps).sort(([a],[b])=>a.localeCompare(b))})).digest('hex');
 return NextResponse.json({...base,needsMapping:false,rows,timestamps,snapshot});
 }catch(e){console.error('Product price preview:',e instanceof Error?e.name:'unknown');return fail('preview_error',500);}
}
