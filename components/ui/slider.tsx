'use client'
import * as S from '@radix-ui/react-slider'
export function Slider({label,value,onChange,min,max,step=1,unit}:{label:string;value:number;onChange:(v:number)=>void;min:number;max:number;step?:number;unit:string}){
 return <div><div className="mb-2 flex justify-between text-sm"><span className="text-silver">{label}</span><span className="font-semibold text-white">{value}{unit}</span></div>
 <S.Root className="relative flex h-5 w-full touch-none select-none items-center" min={min} max={max} step={step} value={[value]} onValueChange={v=>onChange(v[0])} aria-label={label}><S.Track className="relative h-1.5 grow rounded-full bg-white/15"><S.Range className="absolute h-full rounded-full bg-gradient-to-r from-brand to-cyan"/></S.Track><S.Thumb className="block h-5 w-5 rounded-full border-2 border-cyan bg-white shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"/></S.Root></div>}
