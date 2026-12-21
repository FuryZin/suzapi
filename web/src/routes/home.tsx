import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { pocketbasePublic } from '@/lib/pocketbase-public.server';
import { brand } from '@/data/brand';
import type { Product, GalleryImage, Testimonial } from '@/lib/content';
import { Hero } from '@/components/home/hero';
import { FeaturedProducts } from '@/components/home/featured-products';
import { Personalization } from '@/components/home/personalization';
import { About } from '@/components/home/about';
import { GalleryPreview } from '@/components/home/gallery-preview';
import { Testimonials } from '@/components/home/testimonials';
import { Process } from '@/components/home/process';
import { Contact } from '@/components/home/contact';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'SUZAPI DIGITAL | Personalizados em Anápolis',description:'Desde 2017, criando convites digitais, papelaria e lembrancinhas personalizadas em Anápolis. Conheça os produtos e conte sua ideia pelo WhatsApp.',image:brand.hero,jsonLd:[{'@context':'https://schema.org','@type':'WebSite',name:brand.name},{'@context':'https://schema.org','@type':'Organization',name:brand.name,foundingDate:'2017',telephone:'+55 62 99647-2707',sameAs:[brand.instagram],areaServed:'Anápolis, Goiás'}]});}
export async function loader({request}:Route.LoaderArgs){const pb=pocketbasePublic(request);try{const [products,gallery,reviews]=await Promise.all([pb.listRecords<Product>('products',{filter:'featured = true',perPage:4,sort:'created'}),pb.listRecords<GalleryImage>('gallery',{perPage:4,expand:'category'}),pb.listRecords<Testimonial>('testimonials',{perPage:50,sort:'created'})]);return {products:products.items,images:gallery.items,reviews:reviews.items,unavailable:false};}catch{return {products:[],images:[],reviews:[],unavailable:true};}}
export default function HomePage({loaderData}:Route.ComponentProps){return <main><Hero/><FeaturedProducts products={loaderData.products} unavailable={loaderData.unavailable}/><Personalization/><About/><GalleryPreview images={loaderData.images}/><Testimonials reviews={loaderData.reviews}/><Process/><Contact/></main>;}
