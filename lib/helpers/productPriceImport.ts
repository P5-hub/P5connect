export const fields = {
  ean: ['ean','ean code','barcode','gtin'],
  category: ['kategorie','category'], customer_article_number: ['kunden artikelnummer','customer article number'],
  model: ['modell','model','basic material'], sony_article: ['sonyartikel','sony artikel','sony article','cfm'],
  sds_pds: ['sds/pds','sds pds'], retail_price: ['upe','uvp','rrp','retail price'],
  wholesale_price: ['hrp','p2','wholesale price'], contract_discount_percent: ['vertrags-rabatt %','vertragsrabatt','contract discount','oid %'],
  extra_discount_percent: ['zusatz-rabatt %','zusatzrabatt','extra discount','eoid %'], normal_purchase_price: ['normal ek','normal p3','normal purchase price'],
  support_on_invoice: ['support auf rechnung','support on invoice'], price_on_invoice: ['preis auf rechnung','price on invoice','p3','poi'],
  soa: ['soa'], tactical_support: ['taktischen support','tactical support'], vrg: ['vrb','vrg','recycling fee','take back levies'], suisa: ['suisa','copyright levies'],
  min_order_quantity: ['mindest-menge','mindestmenge','moq'], units_per_master_carton: ['stk./ masterkt.','master carton qty'], units_per_palette: ['stk/ palette','pallet qty'],
  origin: ['ursprung','origin'], comment: ['kommentar','comment'], description: ['beschreibung','description'],
} as const;
export type Field = keyof typeof fields;
export type Value = string | number | null;
export type Mapping = Partial<Record<Field, number>>;
export type Product = {product_id:number; updated_at?:string; ean:string; product_name:string; active:boolean|null} & Partial<Record<Field|'dealer_invoice_price',Value>>;
export const fieldKeys = Object.keys(fields) as Field[];
const numeric = new Set<Field>(['retail_price','wholesale_price','contract_discount_percent','extra_discount_percent','normal_purchase_price','support_on_invoice','price_on_invoice','tactical_support','vrg','suisa','min_order_quantity','units_per_master_carton','units_per_palette']);
const percent = new Set<Field>(['contract_discount_percent','extra_discount_percent']);
export const norm = (v:unknown) => String(v??'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
export const text = (v:unknown) => String(v??'').trim();
// Only 11/12-digit legacy representations of GTIN-13 are repaired here.
// Do not infer a new product identity from a shortened input.
export function canonicalImportEan(value:unknown):string|null {
 const raw=text(value);
 if(!/^\d{11,13}$/.test(raw))return null;
 const ean=raw.padStart(13,'0');
 if(/^0+$/.test(ean))return null;
 const sum=[...ean].reduce((n,c,i)=>n+Number(c)*(i%2===0?1:3),0);
 return sum%10===0?ean:null;
}
export function importEanLookupKeys(value:unknown):string[] {
 const raw=text(value), canonical=canonicalImportEan(raw);
 if(!canonical)return /^\d{8,14}$/.test(raw)?[raw]:[];
 return [...new Set([canonical, ...[12,11].map(n=>canonical.slice(-n)).filter(s=>s.padStart(13,'0')===canonical)])];
}
export function reconcileImportEans(rows:SourceRow[],products:Product[]):void {
 const byEan=new Map(products.map(p=>[p.ean,p]));
 for(const row of rows){
  const raw=text(row.values.ean),canonical=canonicalImportEan(raw);
  if(!canonical){if(/^\d{11,13}$/.test(raw))row.errors.push('invalid_ean');continue;}
  const matches=importEanLookupKeys(raw).filter(e=>byEan.has(e));
  // Even full-length input must not create a duplicate of a legacy product.
  if(matches.length>1||(matches.length===1&&matches[0]!==canonical)||(raw!==canonical&&matches.length!==1))row.errors.push('invalid_ean');
  row.values.ean=canonical;
 }
}
export const cents = (v:number) => Math.round((v+Number.EPSILON)*100)/100;
// Inverse of existing calcPOI; EP only, not a generic distributor rule.
export const epDealerPrice = (poi:number) => cents(poi*0.92/0.865/0.97);
export function autoMap(headers:unknown[]):Mapping {
 const out:Mapping={}; for(const f of fieldKeys){const names=[f,...fields[f]].map(norm);const hits=headers.map((h,i)=>names.includes(norm(h))?i:-1).filter(i=>i>=0);if(hits.length===1)out[f]=hits[0];} return out;
}
export function parseValue(f:Field,v:unknown,format:string):Value {
 if(v==null||text(v)==='')return null;
 if(!numeric.has(f))return text(v);
 // Excel arithmetic can leave tiny residuals (e.g. 3.55e-15 CHF).
 // Only native numeric monetary cells qualify; never repair text or quantities.
 if(typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<1e-8&&
    ['retail_price','wholesale_price','normal_purchase_price','support_on_invoice','price_on_invoice','tactical_support','vrg','suisa'].includes(f))return 0;
 const s=text(v).replace(/CHF/gi,'').replace(/[\s’']/g,'').replace(',','.');
 if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)%?$/.test(s))throw Error(f);
 let n=Number(s.replace('%','')); if(percent.has(f)&&typeof v==='number'&&format.includes('%'))n*=100;
 if(!Number.isFinite(n)||n<0||(percent.has(f)&&n>100))throw Error(f);
 if(['min_order_quantity','units_per_master_carton','units_per_palette'].includes(f)&&!Number.isInteger(n))throw Error(f);
 if(s.endsWith('%')&&!percent.has(f))throw Error(f);
 return cents(n);
}
export type SourceRow={rowNumber:number;values:Partial<Record<Field,Value>>;warnings:string[];errors:string[]};
export type Change={field:Field|'dealer_invoice_price'|'product_name';old:Value;next:Value;kind:'price'|'master'};
export type Comparison={distributorPriceMissing?:boolean;rowNumber:number;ean:string;name:string;category:string;status:'new'|'inactive'|'changed'|'same'|'error';changes:Change[];warnings:string[];errors:string[];existingDealerPrice:Value;calculatedDealerPrice:Value};
export function compareRows(rows:SourceRow[],products:Product[],allowFormula:boolean):Comparison[]{
 const byEan=new Map(products.map(p=>[p.ean,p])); const counts=new Map<string,number>();
 for(const r of rows){const e=text(r.values.ean);if(e)counts.set(e,(counts.get(e)??0)+1);}
 return rows.map(r=>{const v=r.values,e=text(v.ean),p=byEan.get(e),warnings=[...r.warnings],errors=[...r.errors],changes:Change[]=[];
 if(!e||!/^\d{8,14}$/.test(e))errors.push('invalid_ean');else if(e.length!==13)warnings.push('ean_length');
 if((counts.get(e)??0)>1)errors.push('duplicate_ean');
 if(!p&&!text(v.sony_article))errors.push('missing_article');
 if(p&&text(v.sony_article)&&text(p.sony_article)&&text(v.sony_article)!==text(p.sony_article))warnings.push('article_mismatch');
 for(const f of fieldKeys){if(f==='ean'||v[f]==null)continue;const next=v[f]!,old=p?.[f]??null;const same=typeof next==='number'?old!=null&&Number.isFinite(Number(old))&&cents(Number(old))===next:typeof old==='string'&&old.trim()===next;if(!same)changes.push({field:f,old,next,kind:numeric.has(f)&&!['min_order_quantity','units_per_master_carton','units_per_palette'].includes(f)?'price':'master'});}
 if(!p&&text(v.sony_article))changes.push({field:'product_name',old:null,next:text(v.sony_article),kind:'master'});
 const old=p?.dealer_invoice_price??null,oldPoi=Number(p?.price_on_invoice??0),newPoi=Number(v.price_on_invoice??0);
 const calc=allowFormula&&newPoi>0?epDealerPrice(newPoi):null;
 if(calc!==null){if(p&&old!=null&&oldPoi>0&&Math.abs(cents(Number(old))-epDealerPrice(oldPoi))>0.011)warnings.push('manual_price');else if(p&&(old==null||oldPoi<=0))warnings.push('missing_old_price');else if(old==null||cents(Number(old))!==calc)changes.push({field:'dealer_invoice_price',old,next:calc,kind:'price'});}
 if(v.price_on_invoice==null||newPoi<=0)warnings.push('missing_poi');
 return {rowNumber:r.rowNumber,ean:e,name:p?.product_name||text(v.sony_article)||text(v.model),category:text(v.category??p?.category),status:errors.length?'error':!p?'new':p.active!==true?'inactive':changes.length?'changed':'same',changes,warnings:[...new Set(warnings)],errors:[...new Set(errors)],existingDealerPrice:old,calculatedDealerPrice:calc};
 });
}

// Shared client/server commit eligibility. Preview and export remain unrestricted.
export const commitPriceFields = new Set<string>(['retail_price','wholesale_price','contract_discount_percent','extra_discount_percent','normal_purchase_price','support_on_invoice','price_on_invoice','tactical_support','vrg','suisa','min_order_quantity']);
export type CommitDecision = 'keep'|'calculate';
export const maxCommitItems = 200;
export function commitChanges(row:Comparison, decision:CommitDecision) {
 if(!['changed','same'].includes(row.status)||!/^\d{13}$/.test(row.ean)||row.errors.length||row.warnings.some(w=>!['manual_price','missing_old_price'].includes(w))||typeof row.calculatedDealerPrice!=='number'||row.calculatedDealerPrice<=0||row.changes.some(c=>c.field!=='dealer_invoice_price'&&(!commitPriceFields.has(c.field)||typeof c.next!=='number'||!Number.isFinite(c.next)||c.next<0))) return null;
 if(decision==='keep'&&(typeof row.existingDealerPrice!=='number'||row.existingDealerPrice<=0))return null;
 const changes=Object.fromEntries(row.changes.filter(c=>commitPriceFields.has(c.field)).map(c=>[c.field,c.next]));
 if(!Object.keys(changes).length&&(decision==='keep'||row.existingDealerPrice===row.calculatedDealerPrice))return null;
 return changes;
}

// New items: derive all persisted values from the signed/replayed source row.
export function newProductPayload(row:Comparison, decision:CommitDecision, brand:string) {
 if(row.status!=='new'||decision!=='calculate'||!['Sony','BRAVIA'].includes(brand)||!/^\d{13}$/.test(row.ean)||row.errors.length||row.warnings.length||typeof row.calculatedDealerPrice!=='number'||row.calculatedDealerPrice<=0)return null;
 const values=Object.fromEntries(row.changes.map(c=>[c.field,c.next]));
 const master:Record<string,string|number>={brand}; const changes:Record<string,number>={};
 for(const f of ['product_name','sony_article','model','category','sds_pds','customer_article_number','description','origin','comment']){const v=values[f];if(typeof v==='string'&&v.trim())master[f]=v.trim();}
 if(!master.sony_article||master.product_name!==master.sony_article||!master.model)return null;
 for(const f of ['units_per_master_carton','units_per_palette']){const v=values[f];if(v!=null){if(typeof v!=='number'||!Number.isInteger(v)||v<0)return null;if(v>0)master[f]=v;}}
 for(const f of commitPriceFields){const v=values[f];if(v!=null){if(typeof v!=='number'||!Number.isFinite(v)||v<0)return null;changes[f]=v;}}
 if(['retail_price','wholesale_price','price_on_invoice','min_order_quantity'].some(f=>!(changes[f]>0)))return null;
 return {action:'insert' as const,new_product:master,changes};
}

// Existing products: selected fields only, derived from the server-replayed preview.
export type ImportOptions={prices:boolean;master:boolean;names:boolean};
const masterFields=new Set(['model','category','sds_pds','customer_article_number','description','origin','units_per_master_carton','units_per_palette']);
// An exact Sony .SYH suffix omission is allowed only for price-only updates.
// Keep both stored article names intact; unrelated article mismatches still block.
export function hasBlockingExistingWarning(row:Comparison,options:ImportOptions):boolean {
 const article=row.changes.find(c=>c.field==='sony_article');
 const suffixOnly=options.prices&&!options.master&&!options.names&&
  canonicalImportEan(row.ean)===row.ean&&typeof article?.old==='string'&&
  typeof article.next==='string'&&/^[A-Z0-9-]+$/.test(article.next)&&
  article.old===`${article.next}.SYH`;
 return row.warnings.some(w=>!['manual_price','missing_old_price','missing_poi'].includes(w)&&
  !(w==='article_mismatch'&&((options.master&&options.names)||suffixOnly)));
}
export function existingProductPayload(row:Comparison,decision:CommitDecision,options:ImportOptions){
 if(!['changed','same'].includes(row.status)||!/^\d{13}$/.test(row.ean)||row.errors.length||hasBlockingExistingWarning(row,options))return null;
 const master_changes:Record<string,string|number>={};
 if(options.master)for(const c of row.changes){
  if(!masterFields.has(c.field)&&!(options.names&&c.field==='sony_article'))continue;
  if(['units_per_master_carton','units_per_palette'].includes(c.field)){if(typeof c.next!=='number'||!Number.isInteger(c.next)||c.next<=0)continue;}
  else if(typeof c.next!=='string'||!c.next.trim())continue;
  master_changes[c.field]=c.next as string|number;
 }
 const priceRow={...row,changes:row.changes.filter(c=>commitPriceFields.has(c.field)||c.field==='dealer_invoice_price'),warnings:row.warnings.filter(w=>w!=='article_mismatch')};
 const changes=options.prices?commitChanges(priceRow,decision):null;
 // Do not silently ignore requested price changes that fail validation.
 const priceRequested=options.prices&&(priceRow.changes.some(c=>commitPriceFields.has(c.field))||(decision==='calculate'&&row.calculatedDealerPrice!==null&&row.existingDealerPrice!==row.calculatedDealerPrice));
 if(priceRequested&&!changes)return null;
 if(!changes&&!Object.keys(master_changes).length)return null;
 return {changes:changes??{},master_changes,update_prices:changes!==null,allow_name_changes:options.master&&options.names};
}

// Resolve saved labels rather than column positions; refuse ambiguity and known conflicting labels.
export function resolveProfileMapping(headers:unknown[], saved:unknown):Mapping|null {
 if(!saved||typeof saved!=='object'||Array.isArray(saved))return null;
 const entries=Object.entries(saved);const result:Mapping={};const used=new Set<number>();
 for(const [key,label] of entries){
  if(!fieldKeys.includes(key as Field)||typeof label!=='string'||!norm(label))return null;
  const f=key as Field;
  const matches=headers.map((h,i)=>norm(h)===norm(label)?i:-1).filter(i=>i>=0);
  if(matches.length!==1||used.has(matches[0]))return null;
  const owners=fieldKeys.filter(k=>[k,...fields[k]].some(a=>norm(a)===norm(label)));
  if(owners.length&&!owners.includes(f))return null;
  result[f]=matches[0];used.add(matches[0]);
 }
 if(result.ean===undefined||result.price_on_invoice===undefined)return null;
 // Never silently ignore a newly recognised column or another recognised alias.
 const automatic=autoMap(headers);
 for(const f of fieldKeys){const aliases=[f,...fields[f]].map(norm);if(headers.filter(h=>aliases.includes(norm(h))).length>1)return null;if(automatic[f]!==undefined&&automatic[f]!==result[f])return null;}
 return result;
}
