'use client';

import { useEffect } from 'react';

import V2Nav from './V2Nav';
import Hero from './Hero';
import Proof from './Proof';
import About from './About';
import Experience from './Experience';
import Ecosystem from './Ecosystem';
import Work from './Work';
import Process from './Process';
import Services from './Services';
import Contact from './Contact';
import Footer from './Footer';

/** The redesigned home page — the default ("pro") theme. */
export default function V2Home() {
  /* Tell a pending theme switch that this tree is on screen (see setTheme). */
  useEffect(() => {
    window.dispatchEvent(new Event('aj-theme-ready'));
  }, []);

  return (
    <div className="v2">
      <V2Nav />
      <main id="main">
        <Hero />
        <Proof />
        <About />
        <Experience />
        <Ecosystem />
        <Work />
        <Process />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
