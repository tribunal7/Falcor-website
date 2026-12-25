import Link from 'next/link'
import {rooms,previewRobots} from '@/lib/importRooms'
import {notFound} from 'next/navigation'
type Props={params:Promise<{room:string}>}
export const dynamicParams=false
export function generateStaticParams(){return rooms.map(r=>({room:r.slug}))}
export async function generateMetadata({params}:Props){
 const {room}=await params
 const r=rooms.find(x=>x.slug===room)
 if(!r)return {}
 return {...previewRobots,title:r.city+' '+r.name+' | '+r.product.name,description:r.idea.split('. ')[0]+'.',alternates:{canonical:'/design-ideas/'+room+'/'},openGraph:{images:[r.image]}}
}
export default async function Room({params}:Props){
 const {room}=await params
 const r=rooms.find(x=>x.slug===room)
 if(!r)notFound()
 const base='/porcelain-tile/'+r.product.slug+'/'
 const peers=rooms.filter(x=>x.key===r.key)
 const next=peers[(peers.indexOf(r)+1)%peers.length]
 return <article className="section import-room"><div className="shell">
 <Link className="text-link" href={base}>← {r.product.name} 24×48</Link>
 <div className="two-col" style={{marginTop:40}}>
 <div><img width="619" height="408" style={{width:'100%',height:'auto'}} src={r.image} alt={r.product.name+' design rendering for a '+r.name.toLowerCase()}/><small>Design visualization · {r.product.name} matte porcelain</small></div>
 <div><p className="eyebrow">{r.city} / {r.name}</p><h1>{r.title}</h1><p className="long-copy">{r.idea}</p>
 <h3>Planning the 24 × 48 layout</h3><p>{r.layout}</p><h3>Before you specify</h3><p>{r.review}</p>
 <div className="button-row"><Link className="button button-dark" href={base+'#quote'}>Request a quote</Link><Link className="button button-light" href={base+'#estimate'}>Estimate quantity</Link></div>
 <p><Link className="text-link" href={'/design-ideas/'+next.slug+'/'}>Next idea · {next.name} →</Link></p></div></div></div></article>
}