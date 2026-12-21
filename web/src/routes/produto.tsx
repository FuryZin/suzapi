import type { Route } from './+types/produto';
import { seo } from '@/lib/seo';
import { pocketbasePublic } from '@/lib/pocketbase-public.server';
import type { Product } from '@/lib/content';
import { brand } from '@/data/brand';
import { ProductDetail } from '@/components/product/product-detail';
export async function loader({request,params}:Route.LoaderArgs){const pb=pocketbasePublic(request);const product=await pb.findFirstRecord<Product>('products',pb.filter('slug = {:slug}',{slug:params.slug}),{expand:'category'});if(!product)throw new Response('Produto não encontrado',{status:404});return {product};}
export function meta({matches,location,loaderData}:Route.MetaArgs){const product=loaderData?.product;return seo({matches,location},{title:product?`${product.name} | SUZAPI DIGITAL`:'Produto não encontrado | SUZAPI DIGITAL',description:product?`Conheça ${product.name.toLowerCase()} da SUZAPI DIGITAL. Personalize tema, nome e cores para sua ocasião e solicite uma proposta pelo WhatsApp.`:'Explore o catálogo de produtos personalizados da SUZAPI DIGITAL.',image:product?.image_url||brand.hero,jsonLd:product?{'@context':'https://schema.org','@type':'Service',name:product.name,description:product.description,provider:{'@type':'Organization',name:brand.name},areaServed:'Anápolis, Goiás'}:undefined});}
export default function Produto({loaderData}:Route.ComponentProps){return <main><ProductDetail key={loaderData.product.id} product={loaderData.product}/></main>;}
