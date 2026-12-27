import {veronaStudies} from '@/lib/veronaStudies';
import type {Metadata} from 'next';
import Link from 'next/link';
import {cases} from '@/lib/data';

export const metadata:Metadata={title:'Porcelain Tile Case Studies',description:'Explore Falcor porcelain tile case studies, material ideas, layout guidance and project details.'};

export default function Cases(){return <><section className="page-hero falcor-banner"><div className="shell"><div className="banner-copy"><p className="eyebrow">Case studies</p><h1>Porcelain in architectural context.</h1><p>Explore room-specific Falcor case studies across our porcelain collections, with material, layout and project planning guidance.</p></div><img className="banner-art" src="/heroes/case-studies.webp" alt="" width="754" height="498" fetchPriority="high"/></div></section><section className="section"><div className="shell"><div className="case-index-grid">{[...veronaStudies,...cases].map(c=><Link href={`/case-studies/${c.slug}/`} className="study-card" key={c.slug}>{c.hero?<img src={c.hero} alt={c.images[0]?.alt}/>:<div className="study-placeholder">Project image coming soon</div>}<div><p className="eyebrow">{"city" in c && c.city+", FL · "}{c.product} · {c.sector}</p><h2>{c.title}</h2><p>{c.challenge}</p><span>View case study →</span></div></Link>)}</div></div></section></>}
