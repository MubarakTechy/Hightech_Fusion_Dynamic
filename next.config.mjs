/** @type {import('next').NextConfig} */
export default { reactStrictMode:true, poweredByHeader:false,
 images:{formats:['image/avif','image/webp'],remotePatterns:[{protocol:'https',hostname:'images.unsplash.com'}]},
 async redirects(){return [{source:'/about-us',destination:'/about',permanent:true},{source:'/services/solar-installation',destination:'/services/solar-energy',permanent:true},{source:'/services/electronics-and-gadgets',destination:'/services/gadgets-electronics',permanent:true},{source:'/services/gadget-services-and-delivery',destination:'/services/gadget-services',permanent:true}]} };
