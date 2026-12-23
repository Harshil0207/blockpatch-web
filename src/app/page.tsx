import type { Metadata } from 'next';
import { Combos } from '@/components/sections/Combos';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Modes } from '@/components/sections/Modes';
import { PlayYourWay } from '@/components/sections/PlayYourWay';
import { Tagline } from '@/components/sections/Tagline';
import { Trust } from '@/components/sections/Trust';
import { Footer } from '@/components/Footer';
import { Marquee } from '@/components/Marquee';
import { SiteNav } from '@/components/SiteNav';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="flex flex-1 flex-col">
        <Hero />
        <Marquee />
        <Tagline />
        <Modes />
        <Combos />
        <HowItWorks />
        <PlayYourWay />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
