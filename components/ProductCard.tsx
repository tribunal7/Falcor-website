'use client';
import {useState} from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/data';
export default function ProductCard({product,selectedSize}:{product:Product,selectedSize?:string}){
 const [view,setView]=useState(0);
 const large=selectedSize==='24x48' && product.slug==='calacatta-vena';
 const slug=large?'calacatta-vena-24x48':product.slug;
 const source=large?'/surfaces/vena-source.webp':product.slug==='ravello-ivory-24x48'?'/tile-proof/4s.webp':product.slug==='modena-sand-24x48'?'/tile-proof/5s.webp':product.images[0];
 const action=['Full face','Source photo','Surface detail'][view];
 return <article className="product-card">
 <div className="surface-preview">
 <Link href={`/porcelain-tile/${product.slug}/`} className="card-media">
 <img loading="lazy" className={view?'show-face':''} src={view===2?source:`/surfaces/${slug}.webp`} alt={`${product.name} ${large?'24x48':product.size} ${['surface detail','full face','source photograph'][view]}`}/>
 <span className="price-badge">{product.price ? product.price+' / sq. ft.' : 'Request pricing'}</span></Link>
 <button type="button" aria-label={`View ${action} for ${product.name}`} onClick={()=>setView((view+1)%3)}>{action}</button>
 </div>
 <div className="card-body"><p className="eyebrow">{product.slug==='calacatta-vena'?'32x32 / 24x48':product.size} • {product.finish}</p><h3><Link href={`/porcelain-tile/${product.slug}/`}>{product.name}</Link></h3><div className="card-specs">{product.pei !== 'Not specified' && <span>PEI 4</span>}{product.edge ? <><span>{product.edge}</span><span>{product.thickness}</span></> : <span>{product.appearance}</span>}</div><div className="card-actions"><Link href={`/porcelain-tile/${product.slug}/`} className="text-link">View Product →</Link><Link href={`/request-quote/?product=${encodeURIComponent(product.name)}`} className="text-link">Request Quote</Link></div></div></article>}
