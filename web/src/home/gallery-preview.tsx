import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { GalleryGrid } from '@/components/gallery-grid';
import type { GalleryImage } from '@/lib/content';
export function GalleryPreview({ images }: { images: GalleryImage[] }) {
 return <section className="section gallery-preview"><div className="section-heading"><div><span className="eyebrow">CORES, TEXTURAS & POSSIBILIDADES</span><h2>Detalhes que <em>encantam.</em></h2></div><Link className="text-link" to="/galeria">Visite nossa galeria <ArrowUpRight size={17}/></Link></div><p className="section-description">Um convite para imaginar o seu próximo momento especial.</p><GalleryGrid images={images.slice(0,4)}/>{images.some(image=>image.illustrative)&&<p className="media-note">As imagens identificadas como ilustrativas são referências de inspiração, não trabalhos realizados.</p>}</section>;
}
