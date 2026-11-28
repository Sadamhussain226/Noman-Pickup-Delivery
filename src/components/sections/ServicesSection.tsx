import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { HorizontalCarousel } from '@/components/ui/HorizontalCarousel';
import { SERVICES } from '@/config/services';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-16 sm:py-24 bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="TRANSPORTATION SOLUTIONS"
          title="More Ways to Move Your Goods"
          description="Explore our specialized transportation options designed for residential, commercial and light cargo needs across Dubai and the UAE."
          theme="dark"
        />

        <HorizontalCarousel
          gridColsDesktop="lg:grid-cols-3"
          gridColsTablet="md:grid-cols-2"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </HorizontalCarousel>

        {/* Capacity Scope Clarification */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-brand-navy-light border border-white/10 max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm text-white/90 font-medium">
            Strict 3-Ton Payload Policy: We provide 1 Ton, 2 Ton, and 3 Ton pickup transportation. We do not transport oversized industrial freight beyond 3,000 kg.
          </p>
        </div>
      </div>
    </section>
  );
};
