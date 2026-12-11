'use client';

import { useEffect } from 'react';

import Nav from '@/components/Nav';
import Marquee from '@/components/Marquee';
import Hero from '@/sections/Hero';
import Stats from '@/sections/Stats';
import Origin from '@/sections/Origin';
import Powers from '@/sections/Powers';
import Work from '@/sections/Work';
import Services from '@/sections/Services';
import CallToAction from '@/sections/CallToAction';
import Contact from '@/sections/Contact';
import SiteFooter from '@/sections/SiteFooter';
import { useLanguage } from '@/lib/LanguageContext';

/**
 * The comic-book edition of the home page, unchanged. Only loaded once a
 * visitor switches to it, so the default page carries none of its code.
 */
export default function ComicHome() {
  const { t } = useLanguage();

  useEffect(() => {
    window.dispatchEvent(new Event('aj-theme-ready'));
  }, []);

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <Marquee text={t('marquee1')} variant="red" />
        <Origin />
        <Powers />
        <Work />
        <Services />
        <Marquee text={t('marquee2')} variant="yellow" />
        <CallToAction />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
