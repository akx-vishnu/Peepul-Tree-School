import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { schoolData } from '../data/schoolData';
import { whatsappLink } from '../utils/links';

// Phone-only bar: the three things a parent on mobile most often wants.
export default function QuickBar() {
    const { contact, google } = schoolData;
    return (
        <div className="quick">
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`}><Phone size={20} aria-hidden="true" />Call</a>
            <a href={whatsappLink('Hello, I would like to know about admissions.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true" />WhatsApp</a>
            <a href={google.url} target="_blank" rel="noopener noreferrer"><MapPin size={20} aria-hidden="true" />Directions</a>
        </div>
    );
}
