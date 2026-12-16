import {veronaStudies} from '@/lib/veronaStudies';
const questions = [
  [
    "Does Verona Grey look like concrete",
    "Yes. Subtle variations in grey give the matte surface the appearance of finished cement."
  ],
  [
    "How much area does one tile cover",
    "A nominal 24×48 tile covers 8 square feet. Use the coverage printed on the carton to calculate how many boxes to order."
  ],
  [
    "Which grout color works best",
    "Choose a similar grey for subtle joints or a darker grey to emphasize the rectangular layout. Compare cured grout samples against the tile in the room’s lighting."
  ],
  [
    "Does matte porcelain need sealing",
    "Most glazed porcelain does not require sealing. Check the care instructions for the specific tile and grout before applying a sealer."
  ],
  [
    "Can I use Verona Grey in a bathroom",
    "Check the approved applications and slip-resistance data for your installation. A matte finish alone does not establish suitability for a shower floor."
  ],
  [
    "How much extra tile should I order",
    "Allow 10–15% for cuts, waste and future repairs. Ask your installer to check the layout before ordering, especially for diagonal patterns or rooms with many corners."
  ],
  [
    "Can I request volume pricing",
    "Yes. Send your estimated quantity and delivery location to Falcor Surfaces for a project quote."
  ]
];
import Link from 'next/link';
import {products,type Product} from '@/lib/data';
import {siteUrl} from '@/lib/site';
import ProductGallery from './ProductGallery';
import ProductCard from './ProductCard';
import QuoteForm from './QuoteForm';
import styles from './VeronaGrey.module.css';

export default function VeronaGrey({p}:{p:Product}) {
 const url=siteUrl+'/porcelain-tile/'+p.slug+'/';
 const schema=[
  {'@context':'https://schema.org','@type':'Product',name:p.title,description:p.description,url,
   image:p.images.map(src=>siteUrl+src),material:'Porcelain',color:'Grey',size:p.size,brand:{'@type':'Brand',name:'Falcor Surfaces'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   ['Home',siteUrl+'/'],['Porcelain Tile',siteUrl+'/porcelain-tile/'],[p.name,url]
  ].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
 ];
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  <section className="product-hero"><div className="shell">
   <div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/porcelain-tile/">Porcelain Tile</Link> / Verona Grey</div>
   <div className="product-detail-grid">
    <div className={styles.gallery}><ProductGallery images={p.images} name={p.name} size={p.size} finish={p.finish}
     alts={['Verona Grey 24×48 matte porcelain tile on a black warehouse stand','Front view of Verona Grey on a warehouse rack','Straight-on view of the grey concrete pattern','Angled view of the matte tile against a block wall']}/></div>
    <div className="product-summary">
     <p className="eyebrow">Concrete look porcelain</p>
     <h1>Verona Grey 24×48 Matte Porcelain Tile</h1>
     <p className="long-copy">Verona Grey brings the soft grey tones and subtle mineral movement of hand-finished concrete to a large-format porcelain tile. Its matte finish gives the surface a quiet, understated look, while the 24×48 format keeps grout lines to a minimum.</p>
     <div className="spec-chips"><span>24×48 in.</span><span>Matte</span><span>Grey</span><span>8 sq. ft. per tile (nominal)</span></div>
     <div className="button-row"><a href="#quote" className="button button-dark">Request a Quote</a><a className="button button-light" href="tel:+17542239107">Call for Pricing</a></div>
     <a className="education-backlink" href="#quote">Request a Sample</a>
    </div>
   </div>
  </div></section>
  <section className="section section-dark"><div className="shell two-col">
   <div><p className="eyebrow light">Design notes</p><h2>A concrete look for modern interiors</h2></div>
   <div className="large-copy"><p>The fine shifts in tone give Verona Grey depth without a bold pattern. Pair it with pale oak and warm white cabinetry for a softer kitchen palette, or use charcoal accents and brushed metal to bring out its industrial character.</p>
   <p>In an open living space, running the long edge of the tile toward a window or terrace can draw the eye across the room. A closely matched grey grout helps the surface read as one continuous plane.</p></div>
  </div></section>
  <section className="section"><div className="shell narrow">
   <h2>Residential and commercial design</h2>
   <p className="long-copy">Consider Verona Grey for open kitchens, dining rooms, living areas and feature walls. In larger projects, the neutral color can connect a hotel lobby to adjacent corridors or give a retail showroom a consistent backdrop for changing displays. Confirm approved uses with the manufacturer before specifying floors, walls, wet areas or high-traffic commercial spaces.</p>
   <Link className="education-backlink" href="/education/24x24-vs-24x48-porcelain-tile/">Compare tile layouts</Link>
   <Link className="education-backlink" href="/education/polished-vs-matte-porcelain-tile/">Compare matte and polished finishes</Link>
  </div></section>
  <section className="section stone"><div className="shell two-col">
   <div><h2>Frequently asked questions</h2><Link className="education-backlink" href="/education/how-much-porcelain-tile-to-order/">Estimate your tile order</Link></div>
   <div className={styles.faq}>{questions.map(([q,a])=><details key={q}><summary>{q}?</summary><p>{a}</p></details>)}</div>
  </div></section>
  <section id="florida-studies" className="section"><div className="shell">
   <p className="eyebrow">Verona Grey · Case studies</p>
   <h2>Five Florida design studies</h2>
   <p style={{marginBottom:32}}>Explore independent Falcor renderings inspired by Florida properties. Each study considers a different layout decision.</p>
   <div className="case-index-grid">{veronaStudies.map(c=>
    <Link key={c.slug} href={`/case-studies/${c.slug}/`} className="study-card">
     <img src={c.hero} alt={c.images[0].alt} loading="lazy"/>
     <div><p className="eyebrow">{c.city}, FL · {c.sector}</p><h3>{c.title}</h3><p>{c.challenge}</p><span>View design study →</span></div>
    </Link>)}</div>
  </div></section>
  <section id="quote" className="section"><div className="shell quote-layout">
   <div><p className="eyebrow">Pricing and samples</p><h2>Planning a project?</h2><p>Send us your square footage, delivery ZIP code and timeline for availability, volume pricing and a shipping estimate. For a sample, mention Verona Grey in your project details.</p></div>
   <QuoteForm product={p.name}/>
  </div></section>
  <section className="section stone"><div className="shell"><h2>More porcelain tile</h2>
   <div className="product-grid">{products.filter(x=>x.slug!==p.slug && (x.finish===p.finish || x.size===p.size)).slice(0,4).map(x=><ProductCard key={x.slug} product={x}/>)}</div>
  </div></section>
 </>
}
