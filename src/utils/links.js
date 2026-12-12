import { schoolData } from '../data/schoolData';

export const whatsappLink = (text) =>
    `https://wa.me/${schoolData.contact.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
