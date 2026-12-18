import type {Metadata,Viewport} from 'next';import Script from 'next/script';import './globals.css'
import JsonLd from '@/components/layout/JsonLd';import {SITE} from '@/lib/site'
export const metadata:Metadata={metadataBase:new URL(SITE.url),title:{default:SITE.name,template:`%s | ${SITE.short}`},description:'Solar energy, electrical engineering and electronics services in Nigeria.',robots:{index:true,follow:true},verification:process.env.NEXT_PUBLIC_GSC_VERIFICATION?{google:process.env.NEXT_PUBLIC_GSC_VERIFICATION}:undefined}
export const viewport:Viewport={themeColor:'#050a24',width:'device-width',initialScale:1}
export default function Root({children}:{children:React.ReactNode}){const ga=process.env.NEXT_PUBLIC_GA_ID
 return <html lang="en-NG"><body><a href="#main" className="absolute -left-[999px] focus:left-2.5 focus:top-2.5 focus:z-[99] focus:bg-white focus:p-2">Skip to content</a>
 <JsonLd data={{'@context':'https://schema.org','@type':'Organization',name:SITE.name,url:SITE.url,logo:`${SITE.url}/images/logo.webp`,telephone:SITE.tel,areaServed:'NG'}}/>
 {children}
 {ga&&<><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive"/><Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script></>}</body></html>}
