import { schoolData } from '../data/schoolData';

export default function Voices() {
    const { testimonials, google } = schoolData;
    return (
        <section id="testimonials" className="sec">
            <div className="wrap">
                <h2>Parent Stories</h2>
                <p className="lead">Hear from the families who have made Peepul Tree their second home.</p>
                <div className="quotes">
                    {testimonials.map((t) => (
                        <figure key={t.name}>
                            <blockquote>{t.quote}</blockquote>
                            <figcaption><strong>{t.name}</strong> {t.role}</figcaption>
                        </figure>
                    ))}
                </div>
                <a className="btn btn-line" href={google.url} target="_blank" rel="noopener noreferrer">
                    Read all {google.reviews} reviews on Google
                </a>
            </div>
        </section>
    );
}
