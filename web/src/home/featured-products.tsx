import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import type { Product } from '@/lib/content';
export function FeaturedProducts({ products, unavailable }: { products: Product[]; unavailable: boolean }) {
 return <section id="produtos" className="section featured"><div className="section-heading"><div><span className="eyebrow">NOSSO UNIVERSO CRIATIVO</span><h2>Para celebrar <em>do seu jeito.</em></h2></div><Link className="text-link" to="/catalogo">Explore o catálogo completo <ArrowUpRight size={17}/></Link></div><p className="section-description">Do primeiro convite à última lembrancinha, detalhes que contam a sua história.</p>{unavailable?<p className="status-message">Não foi possível carregar o catálogo. Você pode consultar os produtos pelo WhatsApp.</p>:products.length?<div className="product-grid">{products.map(product=><ProductCard key={product.id} product={product}/>)}</div>:<p className="status-message">Estamos preparando novos produtos. Converse conosco para conhecer as possibilidades.</p>}</section>;
}
