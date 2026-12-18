import {listSubmissions,getProducts,dbMode} from '@/lib/db';import {PROJECTS} from '@/lib/content'
export const dynamic='force-dynamic'
export default async function Overview(){const [s,p]=await Promise.all([listSubmissions(),getProducts(true)])
 const stat=(l:string,v:number)=><div key={l} className="rounded-2xl bg-white p-6 shadow-sm"><div className="font-display text-4xl font-bold">{v}</div><div className="text-sm text-mute">{l}</div></div>
 return <><h1 className="mb-2 font-display text-4xl font-bold">Overview</h1><p className="mb-8 text-sm text-mute">Data source: <b>{dbMode()==='supabase'?'Supabase':'local JSON file (development fallback)'}</b>{dbMode()==='local'&&' · set Supabase credentials for production'}.</p>
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[['Total enquiries',s.length],['New enquiries',s.filter(x=>x.status==='new').length],['Pending quotations',s.filter(x=>x.type==='quotation'&&x.status!=='closed'&&x.status!=='quoted').length],['Gadget submissions',s.filter(x=>x.type==='gadget').length],['Published products',p.filter(x=>x.published).length],['Published projects',PROJECTS.length]].map(([l,v])=>stat(l as string,v as number))}</div></>}
