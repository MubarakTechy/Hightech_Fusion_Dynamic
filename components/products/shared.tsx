import Image from 'next/image';import {Cpu} from 'lucide-react';import type {Product} from '@/types';import {photo,STOCK} from '@/lib/photos'
export function ProductImage({p,className=''}:{p:Product;className?:string}){const i=p.image!==undefined?photo(p.image):null;const s=p.stock?STOCK[p.stock]:null
 if(i)return <Image src={i.src} width={i.w} height={i.h} alt={i.alt} sizes="(max-width:768px) 95vw,400px" className={`object-cover ${className}`}/>
 if(s)return <div className="relative h-full w-full"><Image src={s.src} width={s.w} height={s.h} alt={s.alt} unoptimized sizes="(max-width:768px) 95vw,400px" className={`h-full w-full object-cover ${className}`}/><span className="absolute bottom-3 left-3 rounded-full bg-navy/80 px-2.5 py-1 text-[11px] text-silver">Illustrative stock photo</span></div>
 return <div className="grid h-full w-full place-items-center bg-gradient-to-br from-navy-3 to-vio text-white"><Cpu className="h-14 w-14"/></div>}
export const availLabel=(a:Product['availability'])=>a==='in_stock'?'In stock':a==='out_of_stock'?'Out of stock':'Availability on request'
