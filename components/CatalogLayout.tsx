'use client'
import {useState} from 'react'
import type {Product} from '@/lib/data'
import Link from 'next/link'
import ProductGallery from './ProductGallery'
import QuoteForm from './QuoteForm'
import ImportTools,{SampleLink} from './ImportTools'

type Props={
 p:Product
 profile:string[]
 ideas:{title:string;href:string;sector:string;caption:string;image:string}[]
 related:{name:string;size:string;image:string;slug:string;look:string;finish:string}[]
}

export default function CatalogLayout({p,profile,ideas,related}:Props){
 const [look,palette,headline,intro,grout,layout,question,answer]=profile
 const vena=p.slug==='calacatta-vena'
 const snow=p.slug.startsWith('snowflake-calacatta-')
 const [size,setSize]=useState(p.size)
 const [w,h]=size.split('x').map(Number)
 const area=Number((w*h/144).toFixed(2))
 const key=p.slug+(vena?'-'+size:'')
 const name=p.name.split(' '+p.size)[0]
 const quote=vena||snow?name+' '+size:p.name
 const original=vena?[1,2,3].map(n=>'/products/calacatta-vena-'+size+'-warehouse-'+n+'.webp'):p.images
 const extras=ideas.filter(r=>!snow||r.sector.endsWith(size)).concat(ideas.filter(r=>snow&&!r.sector.endsWith(size)))
 const images=Array.from(new Set([...original,...extras.map(r=>r.image)])).slice(0,6)
 const alts=images.map((src,i)=>i<original.length?name+' '+size+' '+p.finish+' porcelain tile · view '+(i+1):name+' · '+ideas.find(x=>x.image===src)?.title)
 const specs=[['Material',p.finish+' porcelain'],['Nominal format',w+' × '+h+' in.'],['Nominal coverage',area+' sq. ft. per tile'],['Color',palette],['Thickness',p.thickness],['Edge',p.edge],['Shade variation',p.shade],['Water absorption',p.absorption],['PEI rating',p.pei],['Price',p.price?p.price+' / sq. ft.':'Request pricing']].filter(([,v])=>v&&v!=='Not specified')
 const faq=[
 [question,answer],
 ['How much does a '+size+' tile cover?','Each piece covers about '+area+' square feet based on nominal dimensions. Use the carton label for the actual coverage and round up to whole boxes when ordering.'],
 ['What should I look for in a '+name+' sample?',p.shade?'The shade rating is '+p.shade+'. Compare several pieces from the available lot beside your trim and cabinet finishes. '+(p.finish==='Matte'?'Check the surface in angled daylight to see the grain.':'View the pieces flat beneath the planned lights so you can judge reflections from the doorway.'):'Review several faces together to judge the range of grey tones. Compare the sample with your wall finish in both daylight and evening light.'],
 ['Can I use '+name+' in a bathroom or entrance?', 'Check the wet slip report and intended use for this exact '+p.finish.toLowerCase()+' finish before choosing it for a wet floor. For a shower, review the slope, drain location and cuts with your installer.'],
  ['How should I plan a large order?','Send a room-by-room takeoff, destination ZIP code and installation schedule. For phased work, ask about reserving matching shade and caliber, pallet quantities and replacement stock. Confirm whether the delivery site has a dock or needs liftgate service.'],
 ]
 return <div className="import-detail">
 <section className="product-hero"><div className="shell">
 <div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/porcelain-tile/">Porcelain Tile</Link> / {p.name}</div>
 <div className="product-detail-grid"><div>
 <ProductGallery key={key} images={images} name={p.name} size={p.size} finish={p.finish} alts={alts}/>
 {images.length>original.length&&<small>Images {original.length+1}–{images.length} show room ideas for this collection.</small>}</div>
 <div className="product-summary"><p className="eyebrow">Porcelain tile · {look}</p><h1>{name} {size} {p.finish} Porcelain Tile</h1>
 {vena&&<div className="product-size-options"><span className="filter-label">Select size</span><div className="button-row">{['32x32','24x48'].map(s=><button key={s} type="button" aria-pressed={s===size} onClick={()=>setSize(s)} className={s===size?'button button-dark':'button button-light'}>{s} in.</button>)}</div></div>}
 {snow&&<div className="button-row">{['24x24','24x48'].map(s=><Link key={s} aria-current={s===size?'page':undefined} href={'/porcelain-tile/snowflake-calacatta-'+s+'/'} className={s===size?'button button-dark':'button button-light'}>{s} in.</Link>)}</div>}
 {p.price&&<div className="product-price"><strong>{p.price}</strong><span>/ sq. ft.</span></div>}
 <div className="spec-chips"><span>{w} × {h} in.</span><span>{p.finish}</span><span>{area} sq. ft. nominal</span></div>
 <p className="long-copy">{intro}</p>
 <div className="delivery-callout"><strong>Nationwide delivery</strong><span>Free delivery on orders of 2,600 sq. ft. or more</span></div>
 <div className="button-row"><a className="button button-dark" href="#quote">Request pricing</a><a className="button button-light" href="tel:+17542239107">Call for pricing</a></div>
 <div className="import-links"><SampleLink/><a href="#tests">Specifications</a><a href="#estimate">Estimate quantity</a></div>
 </div></div></div></section>
 <section className="section stone"><div className="shell two-col"><div>
 <p className="eyebrow">Material palette</p><h2>{headline}</h2>
 <p>{profile[8]}</p><p>{p.finish==='Matte'?'Set the sample beside a smooth cabinet panel and a textured fabric. Walk back to the entrance to see whether the grain still stands out at room scale.':'Compare the tile under a window and beneath an overhead fixture. Reflections can make a polished field appear much lighter from one end of the room than the other.'}</p>
 <Link className="text-link" href="/education/polished-vs-matte-porcelain-tile/">Compare polished and matte finishes →</Link>
 </div><div><h3>Choosing a grout color</h3><p>{grout}</p><h3>Planning the first row</h3><p>{layout}</p>
  <Link className="text-link" href="/education/24x24-vs-24x48-porcelain-tile/">Compare square and rectangular layouts →</Link></div></div></section>
 <section className="section"><div className="shell"><h2>Five ways to use {name}</h2>
 <div className="room-list">{ideas.map(r=><Link key={r.href} href={r.href}><img loading="lazy" width="619" height="408" src={r.image} alt={r.title+' · '+name}/><p className="eyebrow">{r.sector}</p><h3>{r.title} →</h3>{r.caption&&<p>{r.caption.charAt(0).toUpperCase()+r.caption.slice(1)}</p>}</Link>)}</div></div></section>
  <section id="tests" className="section stone"><div className="shell two-col"><div><p className="eyebrow">Architects and contractors</p><h2>Product specifications</h2>
 <p>For a project submittal, request the current factory data for this size and finish. Check wet slip resistance, breaking strength, wear and water absorption against the project requirements before approval.</p>
 <a className="button button-dark" href={'/products/selections/'+key+'.pdf'} download>Download selection sheet (PDF)</a></div>
 <dl>{specs.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
 </section>
  <section className="section" id="estimate"><div className="shell two-col"><div><p className="eyebrow">Order planning</p><h2>How much tile do you need?</h2>
 <p>Measure each room in feet, multiply length by width and add the areas. The calculator starts with 10% extra for cuts and spares. Adjust that allowance with your installer for angled walls or complex layouts.</p>
 <p>Tile counts use nominal dimensions. Use the actual carton coverage for a whole-box estimate. Confirm packing with Falcor before placing an order.</p><Link className="text-link" href="/education/how-much-porcelain-tile-to-order/">Read the measuring guide →</Link></div><ImportTools squareInches={w*h}/></div></section>
 <section className="section stone"><div className="shell narrow"><h2>Frequently asked questions</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className="section" id="quote"><div className="shell quote-layout"><div><p className="eyebrow">Samples and trade orders</p><h2>Request {name} pricing</h2><p>Include the project ZIP code and approximate area. For a bulk quote, add the delivery schedule, receiving conditions and any documentation your contractor needs.</p><a className="text-link" href="tel:+17542239107">Call (754) 223-9107</a></div><QuoteForm product={quote} allowSample/></div></section>
 <section className="section stone"><div className="shell"><h2>Compare similar tile</h2><div className="room-list">{related.map(x=><Link href={'/porcelain-tile/'+x.slug+'/'} key={x.slug}><img loading="lazy" src={x.image} alt={x.name+' porcelain tile'}/><h3>{x.name} →</h3><p>{x.look} · {x.size} · {x.finish}</p></Link>)}</div></div></section>
 </div>
}