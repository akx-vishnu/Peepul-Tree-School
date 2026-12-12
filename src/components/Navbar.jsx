import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { schoolData } from '../data/schoolData';
import logo from '../assets/logo-trim.png';

const links = [
    ['Life here', 'life'],
    ['About', 'about'],
    ['Programs', 'programs'],
    ['Campus', 'campus'],
    ['Contact', 'contact'],
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('');

    useEffect(() => {
        const seen = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' }
        );
        document.querySelectorAll('main section[id]').forEach((s) => seen.observe(s));
        return () => seen.disconnect();
    }, []);

    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <header className="nav">
            <div className="wrap nav-in">
                <a href="#home" className="nav-logo" onClick={() => setOpen(false)}>
                    <img src={logo} alt={`${schoolData.name} home`} />
                </a>
                <nav id="menu" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main">
                    {links.map(([label, id]) => (
                        <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>
                            {label}
                        </a>
                    ))}
                </nav>
                <a href="#contact" className="btn btn-solid nav-cta" onClick={() => setOpen(false)}>Enquire</a>
                <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="menu">
                    {open ? <X /> : <Menu />}
                </button>
            </div>
        </header>
    );
}
