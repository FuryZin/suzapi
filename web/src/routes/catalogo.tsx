import type { Route } from './+types/catalogo';
import { seo } from '@/lib/seo';
import { pocketbasePublic } from '@/lib/pocketbase-public.server';
import type { Product } from '@/lib/content';
import { brand, whatsappLink } from '@/data/brand';
import { PageIntro } from '@/components/page-intro';
import { ProductList } from '@/components/catalog/product-list';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Catálogo de personalizados | SUZAPI DIGITAL',description:'Explore convites, caixas, tags, lembrancinhas e kits de pintura personalizados. Criações para festas em Anápolis, com orçamento direto pelo WhatsApp.',image:brand.hero,jsonLd:{'@context':'https://schema.org','@type':'CollectionPage',name:'Catálogo SUZAPI DIGITAL'}});}
export async function loader({request}:Route.LoaderArgs){try{const result=await pocketbasePublic(request).listRecords<Product>('products',{perPage:500,sort:'created',expand:'category'});return {products:result.items,unavailable:false};}catch{return {products:[],unavailable:true};}}
export default function Catalogo({loaderData}:Route.ComponentProps){return <main><PageIntro label="Nosso catálogo" title="Pequenos detalhes." accent="Grandes lembranças." description="Encontre a inspiração para sua comemoração. Cada criação pode ganhar o seu nome, suas cores e a sua história."/>{loaderData.unavailable?<div className="section status-message">O catálogo está indisponível no momento. <a className="text-link" href={whatsappLink()}>Consulte nossos produtos pelo WhatsApp.</a></div>:<ProductList products={loaderData.products}/>}</main>;}
