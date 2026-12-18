import 'server-only'
// In-memory limiter: protects a single server instance. On serverless/multi-instance hosts use a shared store (Upstash/Redis).
const hits=new Map<string,number[]>()
export function limited(key:string,max=5,windowMs=60_000){const now=Date.now();const a=(hits.get(key)??[]).filter(t=>now-t<windowMs);a.push(now);hits.set(key,a);return a.length>max}
