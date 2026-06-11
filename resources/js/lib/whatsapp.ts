export const WHATSAPP_NUMBER = '2348094460001'; // Format: country code + number without +

export function getWhatsAppLink(message: string): string {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export const whatsappMessages = {
    general: 'Hello! I would like to learn more about your products.',
    order: (orderRef?: string) => 
        orderRef 
            ? `Hello! I have a question about my order ${orderRef}.`
            : 'Hello! I have a question about my order.',
    cart: 'Hello! I have items in my cart and would like to complete my purchase.',
    product: (productName: string) => 
        `Hello! I'm interested in ${productName}. Can you provide more information?`,
    support: 'Hello! I need assistance with my account.',
};

export const socialLinks = {
    instagram: 'https://instagram.com/infinityinnovations1',
    tiktok: 'https://tiktok.com/@infinityinnovations1',
    facebook: 'https://facebook.com/InfinityInnovations',
    linkedin: 'https://linkedin.com/company/infinity-innovations',
    whatsapp: getWhatsAppLink(whatsappMessages.general),
    email: {
        founder: 'Founder@infinityinnovations.com.ng',
        info: 'info@infinityinnovations.com.ng',
    },
};
