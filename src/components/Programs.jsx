import { useState } from 'react';
import { schoolData } from '../data/schoolData';

export default function Programs({ onEnquire }) {
    const [i, setI] = useState(0);
    const p = schoolData.programs[i];

    return (
        <section id="programs" className="sec">
            <div className="wrap">
                <h2>Our Programs</h2>
                <p className="lead">Age-appropriate learning journeys designed to spark curiosity and foster independence.</p>
                <div className="tabs" role="group" aria-label="Choose a program">
                    {schoolData.programs.map((item, n) => (
                        <button key={item.name} className={`c${n}`} aria-pressed={n === i} onClick={() => setI(n)}>
                            <strong>{item.name}</strong>
                            <span>{item.age}</span>
                        </button>
                    ))}
                </div>
                <div className={`panel c${i}`} key={p.name} aria-live="polite">
                    <div>
                        <h3>{p.focus}</h3>
                        <p>{p.details.description}</p>
                        <p className="when">{p.details.schedule}</p>
                        <a href="#contact" className="btn btn-solid" onClick={() => onEnquire(p.name)}>Enquire about {p.name}</a>
                    </div>
                    <ul className="leaves">
                        {p.details.curriculum.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                </div>
            </div>
        </section>
    );
}
