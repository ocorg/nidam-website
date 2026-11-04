import { use } from 'react';
import Hero from '@/components/sections/Hero';
import { setRequestLocale } from 'next-intl/server';
import KeyNumbers from '@/components/sections/KeyNumbers';
import PainSolution from '@/components/sections/PainSolution';
import Tiers from '@/components/sections/Tiers';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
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
      <Tiers />
      <FeaturedProjects />
      <Process />
      <CTASection />
    </main>
  );
}
