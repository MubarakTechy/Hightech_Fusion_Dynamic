export type Appliance={id:string;name:string;watts:number;qty:number;hours:number}
export type Assumptions={sunHours:number;systemEff:number;batteryShare:number;depthOfDischarge:number;simultaneity:number;inverterHeadroom:number;powerFactor:number;panelWatts:number}
export const DEFAULTS:Assumptions={sunHours:4.5,systemEff:0.75,batteryShare:0.6,depthOfDischarge:0.8,simultaneity:0.8,inverterHeadroom:1.25,powerFactor:0.8,panelWatts:550}
export const PRESETS:Omit<Appliance,'id'>[]=[{name:'LED bulb',watts:10,qty:8,hours:6},{name:'Ceiling fan',watts:75,qty:3,hours:8},{name:'Television',watts:100,qty:1,hours:5},{name:'Refrigerator (average draw)',watts:150,qty:1,hours:12},{name:'Laptop',watts:65,qty:1,hours:6},{name:'Phone charger',watts:10,qty:3,hours:3},{name:'Air conditioner (1 HP)',watts:750,qty:1,hours:6},{name:'Water pump',watts:750,qty:1,hours:1}]
export function estimate(list:Appliance[],a:Assumptions){
 const clean=list.map(x=>({...x,watts:Math.max(0,x.watts||0),qty:Math.max(0,x.qty||0),hours:Math.min(24,Math.max(0,x.hours||0))}))
 const connectedW=clean.reduce((s,x)=>s+x.watts*x.qty,0);const dailyWh=clean.reduce((s,x)=>s+x.watts*x.qty*x.hours,0)
 const peakW=connectedW*a.simultaneity;const inverterKva=peakW*a.inverterHeadroom/a.powerFactor/1000
 const batteryKwh=dailyWh*a.batteryShare/a.depthOfDischarge/1000;const panelKwp=dailyWh/(a.sunHours*a.systemEff)/1000
 return {connectedW,dailyKwh:dailyWh/1000,peakW,inverterKva,batteryKwh,panelKwp,panels:Math.ceil(panelKwp*1000/a.panelWatts)}}
export const fmt=(n:number,d=1)=>n.toLocaleString('en-NG',{maximumFractionDigits:d,minimumFractionDigits:0})
