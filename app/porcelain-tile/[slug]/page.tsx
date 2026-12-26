import ImportPreview from '@/components/ImportPreview';
import {profiles} from '@/lib/tileProfiles';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {products} from '@/lib/data';
import ProductDetails from '@/components/ProductDetails';
export const dynamicParams = false;
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=products.find(x=>x.slug===slug);if(p&&['modena-sand-24x48','ravello-ivory-24x48'].includes(slug)){
 const description='Explore '+p.name+' 24x48 matte '+p.appearance.toLowerCase()+' porcelain tile. View room ideas, compare grout colors, estimate quantities and request samples.'
 return {...(process.env.CONTEXT==='production'?{}:{robots:{index:false}}),title:p.title,description,alternates:{canonical:'/porcelain-tile/'+slug+'/'},openGraph:{title:p.title,description,images:[p.images[0]]}}
}
if(!p)return {title:'Product'}
 const profile=profiles[p.slug]
 const description=profile ? p.title+'. '+profile[2]+'. Explore grout colors, layout ideas, samples and quantities.' : p.description.slice(0,155)
 return {title:p.title,description,openGraph:{title:p.title,description,images:[p.images[0]]},alternates:{canonical:'/porcelain-tile/'+slug+'/'}}
}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(p=>p.slug===slug);if(!product)return notFound();if(['modena-sand-24x48','ravello-ivory-24x48'].includes(slug))return <ImportPreview p={product}/>;return <ProductDetails product={product}/>}
