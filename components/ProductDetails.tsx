import {products,cases,type Product} from '@/lib/data'
import {profiles} from '@/lib/tileProfiles'
import {veronaStudies} from '@/lib/veronaStudies'
import CatalogLayout from './CatalogLayout'
import {siteUrl} from '@/lib/site'

export default function ProductDetails({product:p}:{product:Product}){
 const snow=p.slug.startsWith('snowflake-calacatta-')
 const studies=[...cases,...veronaStudies].filter(c=>c.productSlug===p.slug||(snow&&c.productSlug.startsWith('snowflake-calacatta-')))
 const ideas=studies.map(c=>({
  href:'/case-studies/'+c.slug+'/',image:c.hero,
  sector:c.sector+(snow?' · '+products.find(x=>x.slug===c.productSlug)?.size:''),
  title:c.title.split(' | ').pop()||c.title,
  caption:'city' in c ? c.city : (c.scene===c.title||c.scene.length<45?'':c.scene.split(',').slice(0,2).join(','))
 }))
 if(p.slug==='marimol-silk')ideas.push({href:'/design-ideas/marimol-entry/',image:'/products/selections/marimol-entry.webp',sector:'Residential',title:'A coastal apartment entry',caption:'A square grid from the front door to the living room'})
 const profile=profiles[p.slug]
 const score=(x:Product)=>(x.name===p.name?8:0)+(profiles[x.slug]?.[0]===profile[0]?4:0)+(x.finish===p.finish?2:0)+(x.size===p.size?1:0)
 const related=products.filter(x=>x.slug!==p.slug).sort((a,b)=>score(b)-score(a)).slice(0,3).map(x=>({slug:x.slug,name:x.name,size:x.size,finish:x.finish,image:x.images[0],look:profiles[x.slug]?.[0]||x.appearance}))
 const url=siteUrl+'/porcelain-tile/'+p.slug+'/'
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':'Product',name:p.title,url,description:profile[3],image:p.images.map(x=>siteUrl+x),material:'Porcelain',color:profile[1],size:p.slug==='calacatta-vena'?['32x32','24x48']:p.size,brand:{'@type':'Brand',name:'Falcor Surfaces'},
 ...(p.price?{offers:{'@type':'Offer',url,price:p.price.slice(1),priceCurrency:'USD',priceSpecification:{'@type':'UnitPriceSpecification',price:p.price.slice(1),priceCurrency:'USD',unitText:'SQFT'}}}:{})},
 {'@type':'BreadcrumbList',itemListElement:[['Home',siteUrl+'/'],['Porcelain Tile',siteUrl+'/porcelain-tile/'],[p.name,url]].map(([name,item],i)=>({'@type':'ListItem',name,item,position:i+1}))}
 ]}
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><CatalogLayout p={p} profile={profile} ideas={ideas} related={related}/></>
}