import { schoolData } from '../data/schoolData';

// Scrolling band of the school's core values. The second copy only makes the loop seamless.
export default function Ticker() {
    const words = schoolData.coreValues.map((v) => v.title);
    return (
        <div className="ticker">
            <div>
                {[0, 1].map((copy) => (
                    <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                        {words.map((w) => <li key={w}>{w}</li>)}
                    </ul>
                ))}
            </div>
        </div>
    );
}
