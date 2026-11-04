import Hero        from '@/components/sections/Hero';
import SocialProof from '@/components/sections/SocialProof';
import Services    from '@/components/sections/Services';
import Projects    from '@/components/sections/Projects';
import Pricing     from '@/components/sections/Pricing';
import About       from '@/components/sections/About';
import CTASection  from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <SocialProof />
      <Services />
      <Projects />
      <Pricing />
      <About />
      <CTASection />
    </main>
  );
}
