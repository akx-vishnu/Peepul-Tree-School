import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Instagram } from 'lucide-react';
import { schoolData } from '../data/schoolData';

export default function Life() {
    const rail = useRef(null);
    const move = (dir) => rail.current.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' });

    return (
        <section id="life" className="sec deep">
            <div className="wrap head-row">
                <div>
                    <h2>Moments of Joy</h2>
                    <p className="lead">A glimpse into our daily life of exploration and learning.</p>
                </div>
                <div className="row">
                    <button className="round" onClick={() => move(-1)} aria-label="Previous posts"><ArrowLeft /></button>
                    <button className="round" onClick={() => move(1)} aria-label="More posts"><ArrowRight /></button>
                </div>
            </div>
            <div className="rail" ref={rail}>
                {schoolData.instagramPosts.map((p) => (
                    <iframe
                        key={p.code}
                        src={`https://www.instagram.com/${p.type}/${p.code}/embed/`}
                        title={`Instagram: ${p.label}`}
                        loading="lazy"
                        allow="encrypted-media; picture-in-picture; web-share"
                    />
                ))}
            </div>
            <div className="wrap">
                <a className="btn btn-line" href={schoolData.contact.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram size={18} aria-hidden="true" /> Follow @thepeepul_tree
                </a>
            </div>
        </section>
    );
}
