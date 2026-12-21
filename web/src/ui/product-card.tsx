import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { imageUrl, type Product } from '@/lib/content';
import { whatsappLink } from '@/data/brand';
export function ProductCard({ product }: { product: Product }) {
 const src = imageUrl(product);
 return <article className="product-card"><Link className="product-image" to={`/produtos/${product.slug}`}>{src?<img src={src} alt={product.name} width={896} height={1195} loading="lazy"/>:<div className="image-empty">Fotografia em breve</div>}<span className="image-arrow"><ArrowUpRight size={21}/></span>{product.illustrative&&<span className="illustration-label">Imagem ilustrativa</span>}</Link><div className="product-info"><span className="eyebrow">FEITO PARA O SEU MOMENTO</span><Link to={`/produtos/${product.slug}`}><h3>{product.name}</h3></Link><p>{product.description.split('. ')[0]}.</p><a className="text-link" href={whatsappLink(product.name)} target="_blank" rel="noreferrer">Solicitar orçamento <ArrowUpRight size={16}/></a></div></article>;
}
