'use client'
import {Button} from '@/components/ui/button'
export default function Err({reset}:{error:Error;reset:()=>void}){return <section className="grid min-h-[100svh] place-items-center bg-navy p-6 text-center text-white"><div><h1 className="mb-3 text-4xl font-bold">Something went wrong</h1><p className="mb-8 text-silver">Please try again, or message us on WhatsApp.</p><Button onClick={reset}>Try again</Button></div></section>}
