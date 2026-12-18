'use client'
import * as A from '@radix-ui/react-accordion';import {Plus} from 'lucide-react';import {cn} from '@/lib/utils'
export const Accordion=A.Root
export const AccordionItem=({className,...p}:A.AccordionItemProps)=><A.Item className={cn('border-b border-current/15',className)} {...p}/>
export const AccordionTrigger=({className,children,...p}:A.AccordionTriggerProps)=><A.Header><A.Trigger className={cn('group flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-semibold',className)} {...p}>{children}<Plus className="h-5 w-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45"/></A.Trigger></A.Header>
export const AccordionContent=({className,children,...p}:A.AccordionContentProps)=><A.Content className="overflow-hidden data-[state=closed]:animate-[acc-up_.25s_ease-out] data-[state=open]:animate-[acc-down_.3s_ease-out]" {...p}><div className={cn('pb-5 opacity-80',className)}>{children}</div></A.Content>
