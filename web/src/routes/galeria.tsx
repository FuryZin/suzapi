import type { Route } from './+types/galeria';
import { seo } from '@/lib/seo';
import { pocketbasePublic } from '@/lib/pocketbase-public.server';
import type { GalleryImage } from '@/lib/content';
import { brand } from '@/data/brand';
import { PageIntro } from '@/components/page-intro';
import { GalleryGrid } from '@/components/gallery-grid';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Galeria de inspirações | SUZAPI DIGITAL',description:'Explore cores, acabamentos e ideias para convites, papelaria e lembrancinhas personalizadas. Inspire-se para criar seu próximo momento com a Suzapi.',image:brand.hero,jsonLd:{'@context':'https://schema.org','@type':'CollectionPage',name:'Galeria SUZAPI DIGITAL'}});}
export async function loader({request}:Route.LoaderArgs){try{const result=await pocketbasePublic(request).listRecords<GalleryImage>('gallery',{perPage:500,sort:'created',expand:'category'});return {images:result.items,unavailable:false};}catch{return {images:[],unavailable:true};}}
export default function Galeria({loaderData}:Route.ComponentProps){return <main><PageIntro label="Galeria" title="Um olhar de perto." accent="Um mundo de ideias." description="Cores que combinam, texturas que encantam e detalhes para inspirar. Toque em uma imagem para ver de perto."/><section className="section full-gallery">{loaderData.unavailable?<p className="status-message">Não foi possível carregar a galeria. Tente novamente mais tarde.</p>:<GalleryGrid images={loaderData.images} filters/>}<p className="media-note">Imagens identificadas como ilustrativas não representam trabalhos realizados pela SUZAPI DIGITAL. As fotografias reais serão adicionadas ao portfólio.</p></section></main>;}
