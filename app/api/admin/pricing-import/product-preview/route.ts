import { createHash, createHmac } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import * as XLSX from 'xlsx';
import { autoMap, compareRows, fieldKeys, parseValue, text, type Mapping, type SourceRow, type Product } from '@/lib/helpers/productPriceImport';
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
 const sheetName=text(form.get('sheet'))||wb.SheetNames[0];const sheet=wb.Sheets[sheetName];if(!sheet||!sheet['!ref'])return fail('invalid_file');
 const range=XLSX.utils.decode_range(sheet['!ref']);if(range.e.r>20000||range.e.c>200)return fail('invalid_file');
 const rowAt=(r:number)=>Array.from({length:range.e.c+1},(_,c)=>sheet[XLSX.utils.encode_cell({r,c})]?.v??null);
 let header=-1;const requested=text(form.get('header'));if(requested){header=Number(requested)-1;if(!Number.isInteger(header)||header<0||header>range.e.r)return fail('invalid_header');}else{for(let r=0;r<=Math.min(99,range.e.r);r++){const m=autoMap(rowAt(r));if(m.ean!==undefined&&Object.keys(m).length>=3){header=r;break;}}}
 if(header<0)return NextResponse.json({needsMapping:true,sheets:wb.SheetNames,sheet:sheetName,header:1,headers:rowAt(0).map(text),mapping:{},rows:[],metadata:[],formula:false});
 const headers=rowAt(header).map(text);let mapping=autoMap(headers);
 if(form.get('mapping')){const raw=JSON.parse(String(form.get('mapping')));if(!raw||typeof raw!=='object'||Array.isArray(raw))return fail('invalid_mapping');mapping={};const seen=new Set<number>();for(const f of fieldKeys){if(raw[f]===undefined)continue;const n=raw[f];if(!Number.isInteger(n)||n<0||n>=headers.length||seen.has(n))return fail('invalid_mapping');mapping[f]=n;seen.add(n);}}
 const metadata=Array.from({length:header},(_,r)=>rowAt(r).map(text).filter(Boolean).join(' | ')).filter(Boolean);
 const meta=metadata.join('\n');const formula=/Kunde:\s*CH EP Lager\b/i.test(meta)&&/CHF\b/i.test(meta)&&/vRB-Abgaben:\s*Nein/i.test(meta)&&/SUISA-Abgaben:\s*Nein/i.test(meta);
 const base={sheets:wb.SheetNames,sheet:sheetName,header:header+1,headers,mapping,metadata,formula};
 if(mapping.ean===undefined)return NextResponse.json({...base,needsMapping:true,rows:[]});
 const source:SourceRow[]=[];
 for(let r=header+1;r<=range.e.r;r++){const vals=rowAt(r);if(!vals.some(v=>text(v)))continue;const row:SourceRow={rowNumber:r+1,values:{},warnings:[],errors:[]};for(const f of fieldKeys){const c=mapping[f];if(c===undefined)continue;const cell=sheet[XLSX.utils.encode_cell({r,c})];try{row.values[f]=parseValue(f,cell?.v,cell?.z??'');if(f==='ean'&&typeof cell?.v==='number'&&!Number.isSafeInteger(cell.v))row.errors.push('invalid_ean');if(cell?.t==='e')row.errors.push(f);}catch{row.errors.push(f);}}source.push(row);}
 if(source.length>5000)return fail('invalid_file');
 const eans=[...new Set(source.map(r=>text(r.values.ean)).filter(e=>/^\d{8,14}$/.test(e)))];const products:Product[]=[];
 const admin=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{autoRefreshToken:false,persistSession:false}});
 for(let i=0;i<eans.length;i+=100){const {data,error}=await admin.from('products').select('product_id,product_name,active,updated_at,dealer_invoice_price,'+fieldKeys.join(',')).in('ean',eans.slice(i,i+100));if(error)return fail('database_error',500);products.push(...(data??[]) as unknown as Product[]);}
 const rows=compareRows(source,products,formula);
 const timestamps=Object.fromEntries(products.map(p=>[p.ean,p.updated_at]));
 const snapshot=createHmac('sha256',process.env.SUPABASE_SERVICE_ROLE_KEY!).update(JSON.stringify({user:user.id,fileHash,sheetName,header,mapping,rows,timestamps:Object.entries(timestamps).sort(([a],[b])=>a.localeCompare(b))})).digest('hex');
 return NextResponse.json({...base,needsMapping:false,rows,timestamps,snapshot});
 }catch(e){console.error('Product price preview:',e instanceof Error?e.name:'unknown');return fail('preview_error',500);}
}
