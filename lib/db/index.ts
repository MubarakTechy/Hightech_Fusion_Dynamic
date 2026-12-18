import 'server-only'
import fs from 'node:fs/promises';import path from 'node:path';import {randomUUID} from 'node:crypto'
import {createClient} from '@supabase/supabase-js'
import {PRODUCTS_SEED} from '@/lib/content'
import type {Product,Testimonial,Submission,SubmissionStatus,SubmissionType} from '@/types'
/** Supabase is used only when URL + service role key are set. Otherwise a local JSON file (dev fallback, not for serverless hosts). */
export const dbMode=():'supabase'|'local'=>process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY?'supabase':'local'
const sb=()=>createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false}})
type Store={products:Product[];testimonials:Testimonial[];submissions:Submission[]}
const FILE=path.join(process.cwd(),'.data','store.json')
async function read():Promise<Store>{try{return JSON.parse(await fs.readFile(FILE,'utf8'))}catch{return {products:PRODUCTS_SEED,testimonials:[],submissions:[]}}}
async function write(s:Store){await fs.mkdir(path.dirname(FILE),{recursive:true});await fs.writeFile(FILE,JSON.stringify(s,null,1))}
const rowToProduct=(r:any):Product=>({slug:r.slug,name:r.name,category:r.category,description:r.description,details:r.details??[],image:r.image??undefined,stock:r.stock??undefined,price:r.price,availability:r.availability,published:r.published})
export async function getProducts(all=false):Promise<Product[]>{
 if(dbMode()==='supabase'){const q=sb().from('products').select('*').order('name');const {data,error}=await (all?q:q.eq('published',true));if(!error&&data?.length)return data.map(rowToProduct);if(!all)return PRODUCTS_SEED}
 const s=await read();return all?s.products:s.products.filter(p=>p.published)}
export const getProduct=async(slug:string)=>(await getProducts()).find(p=>p.slug===slug)
export async function saveProduct(p:Product){
 if(dbMode()==='supabase'){const {error}=await sb().from('products').upsert({...p,details:p.details,image:p.image??null,stock:p.stock??null});if(error)throw error;return}
 const s=await read();s.products=[...s.products.filter(x=>x.slug!==p.slug),p];await write(s)}
export async function deleteProduct(slug:string){
 if(dbMode()==='supabase'){const {error}=await sb().from('products').delete().eq('slug',slug);if(error)throw error;return}
 const s=await read();s.products=s.products.filter(x=>x.slug!==slug);await write(s)}
export async function getTestimonials(all=false):Promise<Testimonial[]>{
 if(dbMode()==='supabase'){const q=sb().from('testimonials').select('*').order('created_at',{ascending:false});const {data}=await (all?q:q.eq('published',true));return (data??[]) as Testimonial[]}
 const s=await read();return all?s.testimonials:s.testimonials.filter(t=>t.published)}
export async function saveTestimonial(t:Omit<Testimonial,'id'>&{id?:string}){
 const rec={...t,id:t.id??randomUUID()}
 if(dbMode()==='supabase'){const {error}=await sb().from('testimonials').upsert(rec);if(error)throw error;return}
 const s=await read();s.testimonials=[...s.testimonials.filter(x=>x.id!==rec.id),rec];await write(s)}
export async function deleteTestimonial(id:string){
 if(dbMode()==='supabase'){const {error}=await sb().from('testimonials').delete().eq('id',id);if(error)throw error;return}
 const s=await read();s.testimonials=s.testimonials.filter(x=>x.id!==id);await write(s)}
export async function addSubmission(x:Omit<Submission,'id'|'created_at'|'status'>):Promise<void>{
 if(dbMode()==='supabase'){const {error}=await sb().from('submissions').insert({...x,status:'new'});if(error)throw error;return}
 const s=await read();s.submissions.unshift({...x,id:randomUUID(),status:'new',created_at:new Date().toISOString()});await write(s)}
export async function listSubmissions(type?:SubmissionType):Promise<Submission[]>{
 if(dbMode()==='supabase'){let q=sb().from('submissions').select('*').order('created_at',{ascending:false}).limit(500);if(type)q=q.eq('type',type);const {data,error}=await q;if(error)throw error;return data as Submission[]}
 const s=await read();return type?s.submissions.filter(a=>a.type===type):s.submissions}
export async function setSubmissionStatus(id:string,status:SubmissionStatus){
 if(dbMode()==='supabase'){const {error}=await sb().from('submissions').update({status}).eq('id',id);if(error)throw error;return}
 const s=await read();s.submissions=s.submissions.map(a=>a.id===id?{...a,status}:a);await write(s)}
