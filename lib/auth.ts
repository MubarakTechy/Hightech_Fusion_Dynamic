import 'server-only'
import {cookies} from 'next/headers';import {createHmac,timingSafeEqual} from 'node:crypto';import {createServerClient} from '@supabase/ssr'
const NAME='hf_admin'
const secret=()=>process.env.SESSION_SECRET||''
export const sbAuth=()=>!!(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY&&process.env.SUPABASE_SERVICE_ROLE_KEY)
/** Admin auth: Supabase Auth (user must have app_metadata.role === 'admin') when configured; otherwise ADMIN_PASSWORD + SESSION_SECRET. No default credentials. */
export const authConfigured=()=>sbAuth()||!!(process.env.ADMIN_PASSWORD&&secret().length>=24)
const sign=(v:string)=>createHmac('sha256',secret()).update(v).digest('hex')
async function supa(){const c=await cookies();return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>c.getAll(),setAll:(l)=>{try{l.forEach(({name,value,options})=>c.set(name,value,options))}catch{}}}})}
export async function isAdmin():Promise<boolean>{
 if(sbAuth()){const {data}=await (await supa()).auth.getUser();return data.user?.app_metadata?.role==='admin'}
 if(!authConfigured())return false
 const v=(await cookies()).get(NAME)?.value;if(!v)return false;const [exp,sig]=v.split('.');if(!exp||!sig||+exp<Date.now())return false
 const a=Buffer.from(sig),b=Buffer.from(sign(exp));return a.length===b.length&&timingSafeEqual(a,b)}
export async function login(email:string,password:string):Promise<boolean>{
 if(sbAuth()){const s=await supa();const {data,error}=await s.auth.signInWithPassword({email,password});if(error||data.user?.app_metadata?.role!=='admin'){await s.auth.signOut();return false}return true}
 if(!authConfigured())return false
 const a=Buffer.from(password),b=Buffer.from(process.env.ADMIN_PASSWORD!);if(a.length!==b.length||!timingSafeEqual(a,b))return false
 const exp=String(Date.now()+8*3600_000);(await cookies()).set(NAME,`${exp}.${sign(exp)}`,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/admin',maxAge:8*3600});return true}
export async function logout(){if(sbAuth())await (await supa()).auth.signOut();(await cookies()).delete({name:NAME,path:'/admin'})}
