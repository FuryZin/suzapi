export const brand = {
 name: 'SUZAPI DIGITAL',
 whatsapp: '5562996472707',
 phone: '(62) 99647-2707',
 instagram: 'https://www.instagram.com/suzapidigital/',
 location: 'Anápolis – GO',
 hero: 'https://images.hostinger.com/1efc6ddc-18bd-45fb-b830-1954fcfd7bda/0b690ce6-35b8-489f-a85a-54b8f29e46d5.png',
};
export function whatsappLink(product?: string) {
 const message = product ? `Olá, SUZAPI DIGITAL! Gostaria de solicitar um orçamento para ${product}. Podemos conversar sobre a personalização?` : 'Olá, SUZAPI DIGITAL! Gostaria de conversar sobre um pedido personalizado.';
 return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;
}
export const steps = ['Escolha o produto', 'Entre em contato', 'Conte seu tema e os detalhes', 'Aprove a proposta', 'Receba seu pedido'];
