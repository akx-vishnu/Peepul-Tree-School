import { schoolData } from '../data/schoolData';

export default function Day() {
    return (
        <section id="day" className="sec">
            <div className="wrap">
                <h2>A Day at Peepul Tree</h2>
                <p className="lead">Flowing with the natural rhythm of the child.</p>
                <ol className="day">
                    {schoolData.dailyRoutine.map((d) => (
                        <li key={d.time}>
                            <time>{d.time}</time>
                            <h3>{d.activity}</h3>
                            <p>{d.description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
