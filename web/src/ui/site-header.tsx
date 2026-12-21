import { Link, NavLink } from 'react-router';
import { ArrowUpRight, Menu, X, Flower2 } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';
import { whatsappLink } from '@/data/brand';
export function SiteHeader() {
 const menu = useDisclosure();
 return <><div className="announcement">Feito com carinho, pensado para você. <span>Desde 2017</span></div><header className="site-header"><Link className="wordmark" to="/" aria-label="SUZAPI DIGITAL — início"><Flower2 size={34} strokeWidth={1.2}/><span>SUZAPI<small>D I G I T A L</small></span></Link><nav className="desktop-nav" aria-label="Navegação principal"><NavLink to="/" end>Início</NavLink><NavLink to="/catalogo">Produtos</NavLink><Link to="/#sobre">Sobre a Suzapi</Link><NavLink to="/galeria">Galeria</NavLink><Link to="/#contato">Contato</Link></nav><a className="button header-cta" href={whatsappLink()} target="_blank" rel="noreferrer">Vamos criar juntos <ArrowUpRight size={16}/></a><button className="menu-button" {...menu.triggerProps} aria-label="Abrir navegação">{menu.isOpen?<X/>:<Menu/>}</button>{menu.isOpen&&<nav className="mobile-nav" {...menu.panelProps} aria-label="Navegação móvel">{[['/','Início'],['/catalogo','Produtos'],['/#sobre','Sobre a Suzapi'],['/galeria','Galeria'],['/#contato','Contato']].map(([to,name])=><Link key={name} to={to} onClick={menu.close}>{name}</Link>)}<a href={whatsappLink()} target="_blank" rel="noreferrer">Faça seu pedido ↗</a></nav>}</header></>;
}
