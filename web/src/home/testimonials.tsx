import { Quote, Heart } from 'lucide-react';
import type { Testimonial } from '@/lib/content';
export function Testimonials({ reviews }: { reviews: Testimonial[] }) {
 return <section className="testimonials"><div className="center-heading"><Heart size={21} strokeWidth={1.3}/><span className="eyebrow">CARINHO QUE VOLTA</span><h2>Quem recebe, <em>sente.</em></h2></div><div className="quotes">{reviews.map(review=><blockquote key={review.id}><Quote size={25} strokeWidth={1.2}/><p>“{review.quote}”</p><footer>AVALIAÇÃO DE CLIENTE</footer></blockquote>)}</div>{!reviews.length&&<p className="status-message">Em breve, novas avaliações por aqui.</p>}</section>;
}
