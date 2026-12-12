import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { schoolData } from '../data/schoolData';
import { whatsappLink } from '../utils/links';

export default function Contact({ program, onProgram }) {
    const [sent, setSent] = useState('');
    const { contact, programs, google } = schoolData;

    const submit = (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget));
        const url = whatsappLink(
            `*New Admission Inquiry*\n\n*Parent Name:* ${f.parent}\n*Child Name:* ${f.child}\n*Phone:* ${f.phone}\n` +
            `*Program:* ${f.program}\n*Message:* ${f.message || 'No message provided'}`
        );
        window.open(url, '_blank', 'noopener');
        setSent(url);
    };

    return (
        <section id="contact" className="sec">
            <div className="wrap">
                <h2>Get in Touch</h2>
                <p className="lead">We'd love to hear from you. Schedule a visit or ask us anything.</p>
                <div className="contact">
                    <form onSubmit={submit}>
                        <label>Parent’s name<input name="parent" autoComplete="name" required /></label>
                        <label>Child’s name<input name="child" required /></label>
                        <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
                        <label>Program
                            <select name="program" value={program} onChange={(e) => onProgram(e.target.value)}>
                                {programs.map((p) => <option key={p.name}>{p.name}</option>)}
                            </select>
                        </label>
                        <label className="full">Message (optional)<textarea name="message" rows="3" /></label>
                        <button className="btn btn-solid full">Send on WhatsApp</button>
                        <p className="full hint" role="status">
                            {sent
                                ? <>Press send in WhatsApp to finish. Nothing opened? <a href={sent} target="_blank" rel="noopener noreferrer">Open WhatsApp</a></>
                                : 'This opens WhatsApp with your details filled in.'}
                        </p>
                    </form>
                    <div>
                        <ul className="info">
                            <li><Phone aria-hidden="true" /><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></li>
                            <li><Mail aria-hidden="true" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
                            <li><MapPin aria-hidden="true" /><a href={google.url} target="_blank" rel="noopener noreferrer">{contact.address}</a></li>
                        </ul>
                        <iframe
                            className="map"
                            src="https://maps.google.com/maps?q=10.7459906,76.6562549&z=16&output=embed"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Map to Peepul Tree School"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
