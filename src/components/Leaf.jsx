// Peepal leaf: broad heart shape ending in the long "drip tip" that identifies the tree.
export default function Leaf({ className }) {
    return (
        <svg className={className} viewBox="0 0 200 260" fill="none" stroke="currentColor" aria-hidden="true">
            <path pathLength="1" d="M100 40C76 6 14 22 12 82c-2 56 56 82 78 110 7 10 9 30 10 62 1-32 3-52 10-62 22-28 80-54 78-110C186 22 124 6 100 40Z" />
            <path pathLength="1" d="M100 2v38m0 0v214M100 62C82 58 52 58 24 72m76 18c-20 0-52 8-82 26m82 4c-18 2-44 16-66 34m66-6c-14 6-28 18-40 32M100 62c18-4 48-4 76 10m-76 18c20 0 52 8 82 26m-82 4c18 2 44 16 66 34m-66-6c14 6 28 18 40 32" />
        </svg>
    );
}
