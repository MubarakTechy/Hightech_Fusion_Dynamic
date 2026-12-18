'use client'
import Image from 'next/image';import * as Dialog from '@radix-ui/react-dialog';import {ChevronLeft,ChevronRight,X} from 'lucide-react';import {useEffect} from 'react';import type {Photo} from '@/types';import {CATS} from '@/lib/photos'
export default function Lightbox({photos,index,onIndex}:{photos:Photo[];index:number|null;onIndex:(i:number|null)=>void}){
 const go=(d:number)=>onIndex(index===null?null:(index+d+photos.length)%photos.length)
 useEffect(()=>{if(index===null)return;const k=(e:KeyboardEvent)=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)})
 const c=index!==null?photos[index]:null
 return <Dialog.Root open={index!==null} onOpenChange={o=>!o&&onIndex(null)}><Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur"/><Dialog.Content className="fixed inset-0 z-[101] grid place-items-center p-5 focus:outline-none" aria-describedby={undefined}><Dialog.Title className="sr-only">Image viewer</Dialog.Title>
 <Dialog.Close className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-ink" aria-label="Close image"><X className="h-5 w-5"/></Dialog.Close>
 <button aria-label="Previous image" onClick={()=>go(-1)} className="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink"><ChevronLeft/></button><button aria-label="Next image" onClick={()=>go(1)} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink"><ChevronRight/></button>
 {c&&<figure className="max-h-[92vh] max-w-[90vw] text-center"><Image src={c.src} width={c.w} height={c.h} alt={c.alt} sizes="90vw" className="mx-auto max-h-[82vh] w-auto rounded-2xl object-contain"/><figcaption className="mt-3 text-sm text-silver">{c.alt} · {CATS[c.cat]} ({(index??0)+1} of {photos.length})</figcaption></figure>}</Dialog.Content></Dialog.Portal></Dialog.Root>}
