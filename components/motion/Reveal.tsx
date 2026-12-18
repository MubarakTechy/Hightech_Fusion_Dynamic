'use client'
import {motion,useReducedMotion} from 'framer-motion'
export function Reveal({children,d=0,y=32,className,as='div'}:{children:React.ReactNode;d?:number;y?:number;className?:string;as?:'div'|'li'|'article'|'section'}){
 const r=useReducedMotion();const M=motion[as] as typeof motion.div
 return <M className={className} initial={r?false:{opacity:0,y}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'0px 0px -8% 0px'}} transition={{duration:.8,delay:d,ease:[.2,.7,.2,1]}}>{children}</M>}
export function Stagger({children,className}:{children:React.ReactNode;className?:string}){return <motion.div className={className} initial="h" whileInView="s" viewport={{once:true,margin:'0px 0px -8% 0px'}} transition={{staggerChildren:.1}}>{children}</motion.div>}
export const Item=({children,className}:{children:React.ReactNode;className?:string})=><motion.div className={className} variants={{h:{opacity:0,y:28},s:{opacity:1,y:0,transition:{duration:.7,ease:[.2,.7,.2,1]}}}}>{children}</motion.div>
