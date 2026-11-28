import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { CapacitySection } from '@/components/sections/CapacitySection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { ServiceAreasSection } from '@/components/sections/ServiceAreasSection';
import { SEOContentSection } from '@/components/sections/SEOContentSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { ContactCTASection } from '@/components/sections/ContactCTASection';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust Benefits Strip */}
      <TrustStrip />

      {/* 3. Pickup Capacity Tiers (1T, 2T, 3T) */}
      <CapacitySection />

      {/* 4. Split About & Reliability Section */}
      <AboutSection />

      {/* 5. 9 Core Transport Services Grid */}
      <ServicesSection />

      {/* 6. Transparent 3-Step Process */}
      <HowItWorksSection />

      {/* 7. All 7 UAE Emirates Coverage */}
      <ServiceAreasSection />

      {/* 8. SEO Informational Hub & Logistics Guide */}
      <SEOContentSection />

      {/* 9. Interactive FAQ Accordion */}
      <FAQSection />

      {/* 10. High-Impact Closing Contact CTA */}
      <ContactCTASection />
    </>
  );
}
