export const SITE={name:'Hightech Fusion Dynamic Nigerian LTD',short:'Hightech Fusion',url:(process.env.NEXT_PUBLIC_SITE_URL||'https://www.your-domain.com').replace(/\/$/,''),phone:'07014325361',tel:'+2347014325361',wa:'https://wa.me/2347014325361'}
export const waLink=(m:string)=>`${SITE.wa}?text=${encodeURIComponent(m)}`
