import {rooms} from '@/lib/importRooms';
import {veronaStudies} from '@/lib/veronaStudies';
import type {MetadataRoute} from 'next';
import {products,cases} from '@/lib/data';
import {siteUrl} from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap():MetadataRoute.Sitemap {
  const fixed = ['/design-ideas/marimol-entry','', '/porcelain-tile', '/case-studies', '/architects-builders', '/education', '/education/24x24-vs-24x48-porcelain-tile', '/education/polished-vs-matte-porcelain-tile', '/education/how-much-porcelain-tile-to-order', '/education/grout-color-white-marble-look-tile', '/education/what-is-rectified-porcelain-tile', '/education/48x48-porcelain-tile-layout', '/education/pei-rating-commercial-porcelain-tile', '/education/choose-marble-look-porcelain-tile', '/education/porcelain-tile-pallet-delivery', '/education/porcelain-tile-florida-condos', '/delivery', '/about', '/contact', '/request-quote'];
  const publishedCases = [...veronaStudies, ...cases];
  const keywordCollections = ['24x48','24x24','polished','matte','marble-look'];

  return [
    ...fixed.map(u => ({url: siteUrl + u + '/', changeFrequency: 'weekly' as const, priority: u === '' ? 1 : 0.7})),
    ...keywordCollections.map(slug => ({url: `${siteUrl}/porcelain-tile/shop/${slug}/`, changeFrequency: 'weekly' as const, priority: 0.8})),
    ...rooms.map(r=>({url: siteUrl + "/design-ideas/"+r.slug+"/"})),
    ...products.map(p => ({url: `${siteUrl}/porcelain-tile/${p.slug}/`, changeFrequency: 'weekly' as const, priority: 0.9})),
    ...publishedCases.map(c => ({url: `${siteUrl}/case-studies/${c.slug}/`, changeFrequency: 'monthly' as const, priority: 0.6})),
  ];
}
