import { schoolData } from '../data/schoolData';
import Leaf from './Leaf';

export default function Campus() {
    return (
        <section id="campus" className="sec deep">
            <div className="wrap split">
                <div>
                    <h2>Our Campus</h2>
                    <p className="lead">A safe, green sanctuary designed to inspire curiosity and connection with the natural world.</p>
                </div>
                <blockquote className="statement">
                    “The environment is the third teacher.”
                    <cite>Loris Malaguzzi</cite>
                </blockquote>
            </div>
            <div className="wrap">
                <h3 className="sub">Flora &amp; Fauna</h3>
                <p>Discover the rich biodiversity that shares our campus.</p>
                <ul className="flora">
                    {schoolData.floraFauna.map((f) => (
                        <li key={f.name}>
                            <Leaf className="mini-leaf" />
                            <h4>{f.name}</h4>
                            <p>{f.description}</p>
                            <p className="fact">{f.fact}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
