import { redirect } from 'react-router';
import type { Route } from './+types/admin';
import { requireAuth } from '@/lib/require-auth';
import { seo } from '@/lib/seo';
import { CmsPanel } from '@/components/admin/cms-panel';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Painel de conteúdo | SUZAPI DIGITAL',description:'Gerenciamento privado do catálogo, galeria, categorias e avaliações da SUZAPI DIGITAL.',noindex:true});}
export function clientLoader(){const user=requireAuth();if(user.role!=='admin')throw redirect('/login');return {user};}
clientLoader.hydrate=true as const;
export function HydrateFallback(){return <main className="section status-message">Verificando acesso ao painel…</main>;}
export default function Admin(){return <main><CmsPanel/></main>;}
