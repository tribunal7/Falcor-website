'use client';
import {useState} from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/data';
const warehouseBySlug: Record<string,string> = {
  "calacatta-vena": "/products/calacatta-vena-32x32-warehouse-1.webp",
  "amalfi-dusk": "/surfaces/amalfi-dusk-warehouse.webp",
  "avanti-pearl": "/products/avanti-pearl-1.webp",
  "bianco-lusso": "/products/bianco-lusso-1.webp",
  "dolomite-summit": "/products/dolomite-summit-1.webp",
  "brisa-cloud": "/products/brisa-cloud-1.webp",
  "stonica-ash": "/products/stonica-ash-1.webp",
  "marimol-silk": "/surfaces/marimol-silk-warehouse.webp",
  "onice-crema-40x40": "/products/onice-crema-40x40-1.webp",
  "onyx-dawn-24x48": "/surfaces/onyx-dawn-24x48-warehouse.webp",
  "gold-phoenix-24x24-polished": "/surfaces/gold-phoenix-24x24-polished-warehouse.webp",
  "veyra-mist-24x24-matte": "/products/veyra-mist-24x24-matte-1.webp",
  "snowflake-calacatta-24x24": "/products/snowflake-calacatta-24x24-display-front.png",
  "snowflake-calacatta-24x48": "/products/snowflake-calacatta-24x48-display-front.png",
  "verona-grey-24x48": "/products/verona-grey-warehouse.webp",
  "ravello-ivory-24x48": "/products/ravello-ivory-24x48-1.webp",
  "modena-sand-24x48": "/products/modena-sand-24x48-1.webp",
  "calacatta-vena-24x48": "/surfaces/vena-source.webp"
};
export default function ProductCard({product,selectedSize}:{product:Product,selectedSize?:string}){
 const [view,setView]=useState(0);
 const large=selectedSize==='24x48' && product.slug==='calacatta-vena';
 const slug=large?'calacatta-vena-24x48':product.slug;
 const source=warehouseBySlug[slug];
 const action=!source && view===1?'Surface detail':['Full face','Source photo','Surface detail'][view];
 return <article className="product-card">
 <div className="surface-preview">
 <Link href={`/porcelain-tile/${product.slug}/`} className="card-media">
 <img loading="lazy" className={view?'show-face':''} src={view===2?source:`/surfaces/${slug}.webp`} alt={`${product.name} ${large?'24x48':product.size} ${['surface detail','full face','warehouse display'][view]}`}/>
 <span className="price-badge">{product.price ? product.price+' / sq. ft.' : 'Request pricing'}</span></Link>
 <button type="button" aria-label={`View ${action} for ${product.name}`} onClick={()=>setView((view+1)%(source?3:2))}>{action}</button>
 </div>
 <div className="card-body"><p className="eyebrow">{product.slug==='calacatta-vena'?'32x32 / 24x48':product.size} • {product.finish}</p><h3><Link href={`/porcelain-tile/${product.slug}/`}>{product.name}</Link></h3><div className="card-specs">{product.pei !== 'Not specified' && <span>PEI 4</span>}{product.edge ? <><span>{product.edge}</span><span>{product.thickness}</span></> : <span>{product.appearance}</span>}</div><div className="card-actions"><Link href={`/porcelain-tile/${product.slug}/`} className="text-link">View Product →</Link><Link href={`/request-quote/?product=${encodeURIComponent(product.name)}`} className="text-link">Request Quote</Link></div></div></article>}
