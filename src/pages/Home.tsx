import { useEffect } from 'react';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Make from '../components/Make';
import Tuner from '../components/Tuner';
import Process from '../components/Process';
import About from '../components/About';
import Faq from '../components/Faq';
import Brief from '../components/Brief';
import Footer from '../components/Footer';
import { startSmoothScroll, scrollTo } from '../lib/scroll';

export default function Home() {
  useEffect(() => {
    startSmoothScroll();
    // Arriving on /#section (for example from a project page): go there once the page has laid out.
    if (location.hash.length > 1) {
      const id = setTimeout(() => scrollTo(location.hash), 80);
      return () => clearTimeout(id);
    }
  }, []);
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Make />
        <Tuner />
        <Process />
        <About />
        <Faq />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
