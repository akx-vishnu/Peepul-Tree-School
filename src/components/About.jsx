import { schoolData } from '../data/schoolData';

export default function About() {
    const { vision, mission, philosophy, coreValuesSummary, coreValues, noteToParents } = schoolData;
    return (
        <section id="about" className="sec">
            <div className="wrap split">
                <h2>Our Vision</h2>
                <div>
                    <p className="statement">{vision}</p>
                    <p>{mission}</p>
                </div>
            </div>

            <div className="wrap cols">
                {philosophy.map((p) => (
                    <div key={p.title}>
                        <h3>{p.title}</h3>
                        <p>{p.description}</p>
                    </div>
                ))}
            </div>

            <div className="wrap split">
                <div>
                    <h2>Our Values</h2>
                    <p>{coreValuesSummary}</p>
                </div>
                <dl className="values">
                    {coreValues.map((v) => (
                        <div key={v.title}>
                            <dt>{v.title}</dt>
                            <dd>{v.description}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="wrap">
                <article className="letter">
                    <h2>{noteToParents.title}</h2>
                    <p>{noteToParents.content}</p>
                </article>
            </div>
        </section>
    );
}
