'use server'
import {headers} from 'next/headers';import {createClient} from '@supabase/supabase-js';import {randomUUID} from 'node:crypto'
import {contactSchema,quoteSchema,gadgetSchema,flatten,type FieldErrors} from '@/lib/validations';import {addSubmission,dbMode} from '@/lib/db';import {limited} from '@/lib/rate-limit'
export type FormState={ok:boolean;message?:string;errors?:FieldErrors}
const str=(f:FormData)=>Object.fromEntries([...f.entries()].filter(([,v])=>typeof v==='string')) as Record<string,string>
async function guard(){const h=await headers();const ip=(h.get('x-forwarded-for')||'local').split(',')[0].trim();return limited(ip)}
async function upload(f:FormData):Promise<string|undefined>{
 const file=f.get('file');if(!(file instanceof File)||!file.size)return
 if(dbMode()!=='supabase'||file.size>5*1024*1024||!/^image\/(jpeg|png|webp)$/.test(file.type))return
 const sb=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false}});const p=`${new Date().getFullYear()}/${randomUUID()}-${file.name.replace(/[^\w.-]/g,'_')}`
 const {error}=await sb.storage.from('uploads').upload(p,await file.arrayBuffer(),{contentType:file.type});return error?undefined:p}
async function handle(type:'contact'|'quotation'|'gadget',schema:any,f:FormData):Promise<FormState>{
 if(f.get('company'))return {ok:true,message:'Thank you.'} // honeypot
 if(await guard())return {ok:false,message:'Too many submissions. Please wait a minute or message us on WhatsApp.'}
 const r=schema.safeParse(str(f));if(!r.success)return {ok:false,errors:flatten(r.error),message:'Please correct the highlighted fields.'}
 const {name,phone,email,...rest}=r.data as Record<string,string>
 try{const file=await upload(f);await addSubmission({type,name,phone,email:email||undefined,payload:{...rest,...(file?{file}:{})}})}
 catch(e){console.error('submission failed',e);return {ok:false,message:'We could not save your request just now. Please try again or message us on WhatsApp.'}}
 return {ok:true,message:'Your request has been received. Our team will contact you on the number you provided.'}}
export const submitContact=async(_:FormState,f:FormData)=>handle('contact',contactSchema,f)
export const submitQuote=async(_:FormState,f:FormData)=>handle('quotation',quoteSchema,f)
export const submitGadget=async(_:FormState,f:FormData)=>handle('gadget',gadgetSchema,f)
