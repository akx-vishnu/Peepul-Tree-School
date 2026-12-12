import { Star } from 'lucide-react';
import { schoolData } from '../data/schoolData';
import Leaf from './Leaf';
import group from '../assets/photos/group.webp';
import dressup from '../assets/photos/dressup.webp';
import sports from '../assets/photos/sports.webp';

export default function Hero() {
    const { hero, google, programs, admissionsYear } = schoolData;
    return (
        <section id="home" className="hero">
            <div className="falling" aria-hidden="true">
                <i /><i /><i /><i /><i /><i />
            </div>
            <div className="wrap hero-grid">
                <div className="hero-text">
                <p className="hero-note">Admissions open for {admissionsYear}</p>
                <h1>{hero.tagline}</h1>
                <p className="lead">{hero.subTagline}</p>
                <div className="row">
                    <a href="#contact" className="btn btn-solid">{hero.cta}</a>
                    <a href="#life" className="btn btn-line">See life here</a>
                </div>
                <a className="rating" href={google.url} target="_blank" rel="noopener noreferrer">
                    <Star size={18} fill="currentColor" aria-hidden="true" />
                    <strong>{google.rating}</strong> from {google.reviews} reviews on Google
                </a>
                </div>
                <div className="collage">
                    <Leaf className="hero-leaf" />
                    <figure className="shot shot-main"><img src={group} alt="Peepul Tree children standing together under a big tree" width="780" height="780" /><figcaption>Under our tree</figcaption></figure>
                    <figure className="shot shot-a"><img src={dressup} alt="Three children in festive costumes" width="900" height="900" /><figcaption>Dress-up day</figcaption></figure>
                    <figure className="shot shot-b"><img src={sports} alt="A teacher with children holding flowers on sports day" width="900" height="900" /><figcaption>Sports day</figcaption></figure>
                </div>
                <ul className="ages">
                    {programs.map((p) => (
                        <li key={p.name}>
                            <a href="#programs"><strong>{p.name}</strong><span>{p.age}</span></a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
