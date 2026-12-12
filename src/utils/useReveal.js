import { useEffect } from 'react';

const TARGETS = 'main h2, .lead, .cols > div, .values > div, .letter, .day li, .flora li, .quotes figure, .faq details, .rail, .tabs, .contact > *';

// Fades elements in as they are scrolled to. Uses a data attribute so React re-renders leave it alone.
export default function useReveal() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver((entries) => {
            entries.filter((e) => e.isIntersecting).forEach((e) => {
                e.target.dataset.reveal = 'in';
                observer.unobserve(e.target);
            });
        }, { rootMargin: '0px 0px -8% 0px' });

        document.querySelectorAll(TARGETS).forEach((el) => {
            el.style.setProperty('--d', `${([...el.parentNode.children].indexOf(el) % 6) * 90}ms`);
            el.dataset.reveal = 'wait';
            observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);
}
