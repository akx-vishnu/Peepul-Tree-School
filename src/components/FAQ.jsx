import { schoolData } from '../data/schoolData';

export default function FAQ() {
    return (
        <section id="faq" className="sec">
            <div className="wrap split">
                <div>
                    <h2>Common Questions</h2>
                    <p className="lead">Everything you need to know about joining our family.</p>
                </div>
                <div className="faq">
                    {schoolData.faqs.map((f) => (
                        <details key={f.question}>
                            <summary>{f.question}</summary>
                            <p>{f.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
