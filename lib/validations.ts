import {z} from 'zod'
const phone=z.string().trim().min(7,'Enter a valid phone number').max(20).regex(/^[0-9+()\s-]+$/,'Use digits, spaces, + or - only')
const opt=z.string().trim().max(200).optional().or(z.literal(''))
export const contactSchema=z.object({name:z.string().trim().min(2,'Enter your name').max(80),phone,email:z.string().trim().email('Enter a valid email').optional().or(z.literal('')),service:z.string().trim().max(80),message:z.string().trim().min(10,'Tell us a little more').max(2000)})
export const quoteSchema=z.object({name:z.string().trim().min(2,'Enter your name').max(80),phone,email:z.string().trim().email('Enter a valid email').optional().or(z.literal('')),category:z.string().trim().min(2,'Choose a service'),projectType:z.string().trim().min(2,'Choose a project type').max(80),location:z.string().trim().min(2,'Enter a location').max(120),budget:opt,description:z.string().trim().min(10,'Describe your project').max(3000)})
export const gadgetSchema=z.object({name:z.string().trim().min(2,'Enter your name').max(80),phone,email:z.string().trim().email('Enter a valid email').optional().or(z.literal('')),category:z.string().trim().min(2,'Choose a category'),service:z.string().trim().min(2).max(80),description:z.string().trim().min(10,'Describe your request').max(2000)})
export const productSchema=z.object({name:z.string().trim().min(2).max(100),category:z.string().trim().min(2).max(60),description:z.string().trim().min(5).max(600),details:z.string().trim().max(1000).optional(),price:z.coerce.number().positive().optional().or(z.literal('').transform(()=>undefined)),availability:z.enum(['in_stock','enquire','out_of_stock'])})
export const testimonialSchema=z.object({name:z.string().trim().min(2).max(80),role:z.string().trim().max(80).optional(),quote:z.string().trim().min(10).max(600)})
export type FieldErrors=Record<string,string>
export const flatten=(e:z.ZodError):FieldErrors=>Object.fromEntries(e.issues.map(i=>[String(i.path[0]),i.message]))
