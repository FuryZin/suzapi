import type { Route } from './+types/login';
import { seo } from '@/lib/seo';
import { LoginForm } from '@/components/admin/login-form';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Acesso administrativo | SUZAPI DIGITAL',description:'Acesso restrito ao painel de conteúdo da SUZAPI DIGITAL.',noindex:true});}
export default function Login(){return <main><LoginForm/></main>;}
