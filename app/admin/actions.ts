'use server'
import {redirect} from 'next/navigation';import {revalidatePath} from 'next/cache'
import {isAdmin,login,logout} from '@/lib/auth';import {setSubmissionStatus,saveProduct,deleteProduct,saveTestimonial,deleteTestimonial} from '@/lib/db';import {productSchema,testimonialSchema} from '@/lib/validations';import {limited} from '@/lib/rate-limit';import {headers} from 'next/headers'
import type {SubmissionStatus} from '@/types'
async function need(){if(!(await isAdmin()))redirect('/admin/login')}
export async function loginAction(_:{error?:string},f:FormData){const ip=((await headers()).get('x-forwarded-for')||'local').split(',')[0];if(limited('login:'+ip,5,300_000))return {error:'Too many attempts. Try again in a few minutes.'}
 if(!(await login(String(f.get('email')||''),String(f.get('password')||''))))return {error:'Sign-in failed.'};redirect('/admin')}
export async function logoutAction(){await logout();redirect('/admin/login')}
export async function statusAction(f:FormData){await need();await setSubmissionStatus(String(f.get('id')),String(f.get('status')) as SubmissionStatus);revalidatePath('/admin','layout')}
const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
export async function productAction(f:FormData){await need();const r=productSchema.safeParse(Object.fromEntries(f));if(!r.success)return
 const d=r.data;await saveProduct({slug:slugify(d.name),name:d.name,category:d.category,description:d.description,details:(d.details||'').split('\n').map(x=>x.trim()).filter(Boolean),price:typeof d.price==='number'?d.price:null,availability:d.availability,published:f.get('published')==='on'});revalidatePath('/products');revalidatePath('/admin/products')}
export async function deleteProductAction(f:FormData){await need();await deleteProduct(String(f.get('slug')));revalidatePath('/products');revalidatePath('/admin/products')}
export async function testimonialAction(f:FormData){await need();const r=testimonialSchema.safeParse(Object.fromEntries(f));if(!r.success)return;await saveTestimonial({...r.data,published:f.get('published')==='on'});revalidatePath('/');revalidatePath('/admin/testimonials')}
export async function deleteTestimonialAction(f:FormData){await need();await deleteTestimonial(String(f.get('id')));revalidatePath('/');revalidatePath('/admin/testimonials')}
