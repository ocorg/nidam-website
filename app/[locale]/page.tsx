import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import ScrollMotion from '@/components/motion/ScrollMotion';
import Hero from '@/components/sections/Hero';
import KeyNumbers from '@/components/sections/KeyNumbers';
import PainSolution from '@/components/sections/PainSolution';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import Tiers from '@/components/sections/Tiers';
import Process from '@/components/sections/Process';
import CTASection from '@/components/sections/CTASection';

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return (
    <main id="main">
      <Hero />
      <KeyNumbers />
      <PainSolution />
      <FeaturedProjects />
      <Tiers />
      <Process />
      <CTASection />
      <ScrollMotion />
    </main>
  );
}
