import { useState } from 'react';
import useReveal from './utils/useReveal';
import Ticker from './components/Ticker';
import SEO from './components/SEO';
import StructuredData from './components/StructuredData';
import { schoolData } from './data/schoolData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Life from './components/Life';
import About from './components/About';
import Programs from './components/Programs';
import Day from './components/Day';
import Campus from './components/Campus';
import Voices from './components/Voices';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuickBar from './components/QuickBar';

export default function App() {
    const [program, setProgram] = useState(schoolData.programs[0].name);
    useReveal();

    return (
        <>
            <SEO
                title="Home"
                description={schoolData.hero.subTagline}
                keywords="Peepul Tree School, Palakkad, Kindergarten, Nature School, CBSE, Admissions, Playgroup"
            />
            <StructuredData />
            <Navbar />
            <main>
                <Hero />
                <Ticker />
                <Life />
                <About />
                <Programs onEnquire={setProgram} />
                <Day />
                <Campus />
                <Voices />
                <FAQ />
                <Contact program={program} onProgram={setProgram} />
            </main>
            <Footer />
            <QuickBar />
        </>
    );
}
