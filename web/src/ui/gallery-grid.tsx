import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useListFilter } from '@/hooks/use-list-filter';
import { imageUrl, type GalleryImage } from '@/lib/content';
export function GalleryGrid({ images, filters = false }: { images: GalleryImage[]; filters?: boolean }) {
 const [selected,setSelected] = useState<GalleryImage|null>(null);
 const filter = useListFilter({items:images,categoryOf:image=>image.expand?.category?.name || 'Outros'});
 return <>{filters&&<div className="filter-chips"><button className={filter.category===null?'selected':''} onClick={()=>filter.setCategory(null)}>Todas as criações</button>{filter.categories.map(category=><button key={category} className={filter.category===category?'selected':''} onClick={()=>filter.setCategory(category)}>{category}</button>)}</div>}<div className="gallery-grid">{filter.results.map(image=><button className="gallery-item" key={image.id} onClick={()=>setSelected(image)} aria-label={`Ampliar: ${image.title}`}><img src={imageUrl(image)} alt={image.title} width={896} height={1195} loading="lazy"/><span className="gallery-overlay"><span>{image.title}<small>{image.illustrative?'Imagem ilustrativa':'Trabalho SUZAPI DIGITAL'}</small></span><Maximize2 size={19}/></span></button>)}</div>{!filter.results.length&&<p className="status-message">Nenhuma imagem nesta categoria.</p>}<Dialog open={Boolean(selected)} onOpenChange={open=>{if(!open)setSelected(null);}}><DialogContent className="lightbox">{selected&&<><DialogTitle>{selected.title}</DialogTitle><DialogDescription>{selected.illustrative?'Imagem ilustrativa de inspiração. Não representa um trabalho realizado pela marca.':'Detalhes de um trabalho SUZAPI DIGITAL.'}</DialogDescription><img src={imageUrl(selected)} alt={selected.title} width={896} height={1195}/></>}</DialogContent></Dialog></>;
}
