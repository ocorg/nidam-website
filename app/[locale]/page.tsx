import Hero from '@/components/sections/Hero';
import KeyNumbers from '@/components/sections/KeyNumbers';
import PainSolution from '@/components/sections/PainSolution';
import Tiers from '@/components/sections/Tiers';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import Process from '@/components/sections/Process';
import CTASection from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <main>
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
