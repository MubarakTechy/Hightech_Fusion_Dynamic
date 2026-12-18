import {clsx,type ClassValue} from 'clsx';import {twMerge} from 'tailwind-merge'
export const cn=(...i:ClassValue[])=>twMerge(clsx(i))
export const fmtDate=(d:string)=>new Date(d).toLocaleDateString('en-NG',{year:'numeric',month:'long',day:'numeric'})
