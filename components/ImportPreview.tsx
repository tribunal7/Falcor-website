import Link from 'next/link'
import {products,type Product} from '@/lib/data'
import {rooms} from '@/lib/importRooms'
import ProductGallery from './ProductGallery'
import QuoteForm from './QuoteForm'
import ImportTools,{SampleLink} from './ImportTools'

export default function ImportPreview({p}:{p:Product}){
 const ivory=p.slug==='ravello-ivory-24x48'
 const key=ivory?'ravello':'modena'
 const scenes=rooms.filter(x=>x.key===key)
 const root='/products/'+key
 const other=products.find(x=>x.slug===(ivory?'modena-sand-24x48':'ravello-ivory-24x48'))!
 const images=[...p.images,root+'-5.webp',root+'-detail.webp',ivory?scenes[0].image:root+'-home.webp',scenes[1].image]
 const palette=ivory?'Warm ivory with fine white markings':'Sand beige with soft grey grain'
 const alts=['front display','angled display','elevated display','physical sample close-up','living room rendering',ivory?'hotel reception rendering':'office rendering'].map(x=>p.name+' 24x48 · '+x)
 const base='https://falcorsurfaces.com'
 const url=base+'/porcelain-tile/'+p.slug+'/'
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':'Product',name:p.title,url,description:p.description,image:images.map(x=>base+x),material:'Porcelain',color:palette,size:'24 x 48 in',brand:{'@type':'Brand',name:'Falcor Surfaces'}},
 {'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Porcelain Tile','/porcelain-tile/'],[p.name,'/porcelain-tile/'+p.slug+'/']].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:base+path}))}
 ]}
const targets=[
 ['Surface wear on glazed tile','PEI V'],
 ['Stain resistance','Class 5'],
 ['Chemical resistance on glazed tile','GA / GLA / GHA'],
 ['Water absorption (ASTM C373)','≤ 0.5% by weight'],
 ['Frost resistance','Pass'],
 ['Wet slip resistance (DCOF, ANSI A326.3)','Target ≥ 0.50'],
 ['Breaking strength (ASTM C648)','Target ≥ 400 lbf']
]
 const specs=[['Material','Matte porcelain'],['Nominal format','24 × 48 in.'],['Nominal coverage','8 sq. ft. per tile'],['Color',palette],['Estimated shade variation',p.shade],['Edge, thickness and packing','Confirm for the selected lot']]
 const faq=[
 [ivory?'Does Ravello Ivory have bold veins?':'Is Modena Sand more grey or beige?',ivory?'The sample has faint white traces and small pale flecks across an ivory background. For a floor that reads as a field of stone from the doorway, compare several pieces together at standing height.':'The sample reads as warm sand from across a room. Up close, small grey grains give the concrete look its cooler undertone. Compare it with Verona Grey beside a cabinet door or a piece of trim.'],
 ['How consistent is the color between tiles?','The preliminary estimate is '+p.shade+'. A single sample shows surface detail. To judge variation across a floor, ask for several faces from the available lot and arrange them together before approval.'],
 ['Can I use this tile in a bathroom or commercial entry?','Ask for the wet slip test, intended use classification and maintenance instructions for this exact finish. A shower floor also needs a layout compatible with the slope and drain. A matte appearance alone cannot establish slip resistance.'],
 ['How should I plan a large order?','Send a room-by-room takeoff, destination ZIP code and installation schedule. For phased work, ask about reserving matching shade and caliber, pallet quantities and replacement stock. Confirm whether the delivery site has a dock or needs liftgate service.'],
 ['What should I check before ordering a sample?',ivory?'Bring the wall paint, wood finish and grout chips together. A cool white trim can make ivory feel richer, while a cream wall can make the same surface look lighter.':'Choose the materials that will meet the floor directly. Compare the tile with a wood baseboard, metal storefront frame or cabinet kick plate in daylight and under the planned electric lighting.']
 ]
 return <div className="import-detail">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="product-hero"><div className="shell">
 <div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/porcelain-tile/">Porcelain Tile</Link> / {p.name}</div>
 <div className="product-detail-grid"><div>
 <ProductGallery key={key} images={images} name={p.name} size={p.size} finish={p.finish} alts={alts}/>
 <small>Image 4 shows the physical sample. Display and room views are renderings.</small></div>
 <div className="product-summary"><p className="eyebrow">New imports · {p.appearance}</p><h1>{p.title}</h1>
 <div className="spec-chips"><span>24 × 48 in.</span><span>Matte</span><span>8 sq. ft. nominal</span></div>
 <p className="long-copy">{p.description}</p>
 <div className="delivery-callout"><strong>Nationwide delivery</strong><span>Free delivery on orders over 2,600 sq. ft.</span></div>
 <div className="button-row"><a className="button button-dark" href="#quote">Request pricing</a><a className="button button-light" href="tel:+17542239107">Call for pricing</a></div>
 <div className="import-links"><SampleLink/><a href="#tests">Specifications</a><a href="#estimate">Estimate quantity</a></div>
 </div></div></div></section>
 <section className="section stone"><div className="shell two-col"><div>
 <p className="eyebrow">Material palette</p><h2>{ivory?'The detail in an ivory limestone look':'A warmer take on concrete'}</h2>
 <p>{ivory?'The markings are easiest to see at arm’s length. Step back and the pale dots and short white lines blend into a soft cream field. If the room already has a strongly veined counter, this quieter pattern gives the counter room to stand out.':'Modena Sand has a small, tightly spaced grain. At the scale of a full room, the joints create more of the visible pattern than the tile face. That gives you control over how strongly the rectangular layout comes through.'}</p>
 <p>{ivory?'In an open living area, repeat the ivory in just one detail, such as linen drapery. Walnut, olive and bronze give the tile enough contrast to show its warmth.':'For a residential palette, pair the floor with caramel leather and dark green fabric. In a reception area, use pale oak near the floor and repeat the grey grain in metal frames or door hardware.'}</p></div>
 <div><h3>Choosing a grout color</h3><p>{ivory?'Start with ivory if you want the joints to recede. A slightly darker sand color outlines the 24 × 48 format and can work well beside a darker wood threshold. Compare cured samples against the base color between the white markings.':'Warm grey makes the floor grid easier to follow alongside glass partitions. A sand joint softens the grid in apartments where the same floor crosses the kitchen, dining and living areas. Avoid choosing from a printed swatch alone.'}</p>
 <h3>Planning the first row</h3><p>{ivory?'Mark the path from the front door to the main window. Test a joint on that line, then move the layout half a tile. Compare the cuts at the entry and the opposite wall.':'Draw the longest uninterrupted line through the room. Check the resulting cuts at the glazing, door frames and floor boxes before choosing the direction of the long edge.'} Confirm joint width and allowable offset with the installer and manufacturer.</p>
 <Link className="text-link" href="/education/24x24-vs-24x48-porcelain-tile/">Compare square and rectangular layouts →</Link></div></div></section>
 <section className="section"><div className="shell"><p className="eyebrow">Florida design ideas · Renderings</p><h2>Five ways to use {p.name}</h2>
 <div className="room-list">{scenes.map(r=><Link key={r.slug} href={'/design-ideas/'+r.slug+'/'}><img loading="lazy" width="619" height="408" src={r.image} alt={r.name+' with '+p.name+' flooring'}/><p className="eyebrow">{r.city}</p><h3>{r.name} →</h3><p>{r.idea.split('. ')[0]}.</p></Link>)}</div></div></section>
 <section id="tests" className="section stone"><div className="shell two-col"><div><p className="eyebrow">Architects and contractors</p><h2>Product specifications</h2>
 <p>For a project submittal, request the current factory data for this size and finish. Check wet slip resistance, breaking strength, wear and water absorption against the project requirements before approval.</p>
 <a className="button button-dark" href={root+'.pdf'} download>Download selection sheet (PDF)</a></div>
 <dl>{specs.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
 {process.env.CONTEXT!=='production'&&<div className="shell"><details><summary>Staging review · Proposed test targets</summary><p>Planning targets only. Factory test results have not been verified for {p.name}.</p><dl>{targets.map(([test,value])=><div key={test}><dt>{test}</dt><dd>{value}</dd></div>)}</dl></details></div>}</section>
 <section className="section" id="estimate"><div className="shell two-col"><div><p className="eyebrow">Order planning</p><h2>How much tile do you need?</h2>
 <p>Measure each room in feet, multiply length by width and add the areas. The calculator starts with 10% extra for cuts and spares. Adjust that allowance with your installer for angled walls or complex layouts.</p>
 <p>Tile counts use nominal dimensions. Use the actual carton coverage for a whole-box estimate. Confirm packing with Falcor before placing an order.</p><Link className="text-link" href="/education/how-much-porcelain-tile-to-order/">Read the measuring guide →</Link></div><ImportTools key={key}/></div></section>
 <section className="section stone"><div className="shell narrow"><h2>Frequently asked questions</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className="section" id="quote"><div className="shell quote-layout"><div><p className="eyebrow">Samples and trade orders</p><h2>Request {p.name} pricing</h2><p>Include the project ZIP code and approximate area. For a bulk quote, add the delivery schedule, receiving conditions and any documentation your contractor needs.</p><a className="text-link" href="tel:+17542239107">Call (754) 223-9107</a></div><QuoteForm key={key} product={p.name} allowSample/></div></section>
 <section className="section stone"><div className="shell"><h2>Compare similar tile</h2><div className="room-list">{[other,...products.filter(x=>x.slug==='verona-grey-24x48'||x.slug==='snowflake-calacatta-24x48')].map(x=><Link href={'/porcelain-tile/'+x.slug+'/'} key={x.slug}><img loading="lazy" src={x.images[0]} alt={x.name+' porcelain tile'}/><h3>{x.name} →</h3><p>{x.appearance}</p></Link>)}</div></div></section>
 </div>
}