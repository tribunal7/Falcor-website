import Link from 'next/link'
import {products,type Product} from '@/lib/data'
import ProductGallery from './ProductGallery'
import QuoteForm from './QuoteForm'

const targets=[
 ['Surface wear on glazed tile','PEI V'],
 ['Stain resistance','Class 5'],
 ['Chemical resistance on glazed tile','GA / GLA / GHA'],
 ['Water absorption (ASTM C373)','≤ 0.1% by weight · Target'],
 ['Frost resistance','Pass'],
 ['Wet slip resistance (DCOF)','Awaiting test report'],
 ['Breaking strength','Awaiting test report']
]
export default function ImportPreview({p}:{p:Product}){
 const other=products.find(x=>x.slug===(p.name==='Modena Sand'?'ravello-ivory-24x48':'modena-sand-24x48'))!
 return <>
 <section className="product-hero"><div className="shell">
 <div className="breadcrumbs"><Link href="/porcelain-tile/">Porcelain Tile</Link> / {p.name}</div>
 <div className="product-detail-grid"><div>
 <ProductGallery images={p.images} name={p.name} size={p.size} finish={p.finish}/>
 <small>Illustrative renderings based on the sample. Confirm color with a physical tile.</small></div>
 <div className="product-summary">
 <p className="eyebrow">New imports • {p.appearance}</p>
 <h1>{p.title}</h1>
 <div className="spec-chips"><span>24 × 48 in.</span><span>{p.finish}</span><span>8 sq. ft. nominal</span></div>
 <p className="long-copy">{p.description}</p>
 <p><strong>Estimated shade variation</strong> · {p.shade}</p>
 <p><strong>Water resistance</strong> · Target absorption of 0.1% or less by weight. Factory testing pending confirmation.</p>
 <div className="button-row"><a className="button button-dark" href="#quote">Request pricing</a>
 <a className="button button-light" href="#tests">Review test targets</a></div>
 <p><Link className="text-link" href={'/porcelain-tile/'+other.slug+'/'}>Compare {other.name} →</Link></p>
 </div></div></div></section>
 <section id="tests" className="section stone" style={{scrollMarginTop:100}}><div className="shell two-col">
 <div><p className="eyebrow">{p.name} • Technical review</p><h2>Proposed test targets</h2>
 <p>These targets await factory confirmation. No test results have been verified for this tile. Confirm suitability for wet areas and commercial traffic before specifying.</p>
 <p>Thickness, edge treatment and shade variation also require confirmation.</p></div>
 <table style={{width:'100%',borderCollapse:'collapse',textAlign:'left'}}><thead><tr><th>Test</th><th>Target or status</th></tr></thead>
 <tbody>{targets.map(([test,value])=><tr key={test} style={{borderTop:'1px solid #ccc'}}><td style={{padding:'16px 10px 16px 0'}}>{test}</td><td>{value}</td></tr>)}</tbody></table>
 </div></section>
 <section className="section" id="quote" style={{scrollMarginTop:100}}><div className="shell quote-layout"><h2>Request pricing for {p.name}</h2><QuoteForm product={p.name}/></div></section>
 </>
}
