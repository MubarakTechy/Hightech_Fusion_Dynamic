import {MessageCircle} from 'lucide-react';import {waLink} from '@/lib/site';import {btn} from '@/components/ui/button'
export default function WaButton({msg,children='Enquire on WhatsApp',variant='primary',size='md',className=''}:{msg:string;children?:React.ReactNode;variant?:'primary'|'outline'|'dark';size?:'sm'|'md'|'lg';className?:string}){
 return <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className={btn(variant,size,className)}><MessageCircle className="h-5 w-5"/>{children}</a>}
