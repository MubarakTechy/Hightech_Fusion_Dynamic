import Link from 'next/link';import {btn} from '@/components/ui/button'
export const metadata={title:'Page not found',robots:{index:false}}
export default function NF(){return <section className="grid min-h-[100svh] place-items-center bg-navy p-6 text-center text-white"><div><p className="mb-2 font-display text-7xl font-bold text-cyan">404</p><h1 className="mb-3 text-4xl font-bold">Page not found</h1><p className="mb-8 text-silver">The page may have moved. Head back to the homepage.</p><Link href="/" className={btn()}>Back to home</Link></div></section>}
