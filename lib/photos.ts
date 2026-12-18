import imgs from './images.json'
import type {Photo} from '@/types'
export const PHOTOS=imgs as Photo[]
export const photo=(id:number)=>PHOTOS[id]
export const CATS={roof:'Solar Installations',inv:'Inverters & Batteries',elec:'Electrical Projects',eq:'Equipment & Supply'} as const
// Illustrative stock photography (Unsplash License) - NOT company projects or products.
const U=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=70`
export const STOCK={gadgets:{src:U('photo-1678851836066-dc27614cc56b'),w:1400,h:1000,alt:'Assorted tech gadgets and accessories arranged on a desk',credit:'Sayan Majhi',url:'https://unsplash.com/photos/qeICalRUfMU'},
 desk:{src:U('photo-1413708617479-50918bc877eb'),w:1400,h:1000,alt:'Laptop, headphones and assorted gadgets in a flat lay',credit:'Oscar Nilsson',url:'https://unsplash.com/photos/W-oqNwbmin0'}}
