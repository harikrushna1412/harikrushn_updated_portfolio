import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Projects from './components/Projects';
import AiApproach from './components/AiApproach';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Don't hijack scrolling for anyone who asked for less motion.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    /*
     * Scroll feel — the single place to tune it.
     *
     * The default 1:1 wheel mapping flings the page from top to bottom fast
     * enough that section entrances finish off-screen before you arrive.
     * Damping the wheel and lengthening the glide gives each section time to
     * play. Touch is left close to natural, because a damped multiplier on a
     * phone reads as broken rather than smooth.
     */
    const lenis = new Lenis({
      duration: 1.5, // length of the inertial glide after input stops
      wheelMultiplier: 0.7, // distance travelled per wheel notch
      touchMultiplier: 1.2,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)), // expo-out
    });

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Anchor links must go through Lenis, or they fight it.
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      // A deliberate glide, so sections animate on the way past.
      lenis.scrollTo(target, { offset: -72, duration: 1.4 });
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Experience />
        <Projects />
        <AiApproach />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
