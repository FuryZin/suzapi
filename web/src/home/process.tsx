import { steps } from '@/data/brand';
export function Process() {
 return <section className="section process"><div className="center-heading"><span className="eyebrow">DA SUA IDEIA ATÉ VOCÊ</span><h2>Simples, próximo <em>e especial.</em></h2><p>Você compartilha o sonho. A gente cuida dos detalhes.</p></div><ol className="process-steps">{steps.map((step,i)=><li key={step}><span className="step-number">0{i+1}</span><h3>{step}</h3></li>)}</ol><p className="process-note">Prazos, quantidades, entrega e pagamento são combinados diretamente pelo WhatsApp, antes da aprovação.</p></section>;
}
