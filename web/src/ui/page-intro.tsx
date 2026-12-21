import { Link } from 'react-router';
import { Flower2 } from 'lucide-react';
export function PageIntro({label,title,accent,description}:{label:string;title:string;accent:string;description:string}){return <section className="page-intro"><div className="breadcrumbs"><Link to="/">Início</Link><span>/</span><span>{label}</span></div><span className="eyebrow">{label}</span><h1>{title} <em>{accent}</em></h1><p>{description}</p><Flower2 className="intro-flower" strokeWidth={0.6} aria-hidden="true"/></section>;}
