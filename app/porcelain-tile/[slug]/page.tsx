import ImportPreview from '@/components/ImportPreview';
import VeronaGrey from '@/components/VeronaGrey';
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
return p?{title:p.title,
 ...(slug==='verona-grey-24x48' ? {openGraph:{title:p.title,description:p.description,images:[p.images[0]]}} : {}),
 description:p.description.slice(0,158),alternates:{canonical:`/porcelain-tile/${p.slug}/`}}:{title:'Product'}}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(p=>p.slug===slug);if(!product)return notFound();if(['modena-sand-24x48','ravello-ivory-24x48'].includes(slug))return <ImportPreview p={product}/>;if(slug==='verona-grey-24x48') return <VeronaGrey p={product}/>;return <ProductDetails product={product}/>}
