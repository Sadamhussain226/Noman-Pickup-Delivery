import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AreaCard } from '@/components/ui/AreaCard';
import { HorizontalCarousel } from '@/components/ui/HorizontalCarousel';
import { SERVICE_AREAS } from '@/config/service-areas';

export const ServiceAreasSection: React.FC = () => {
  return (
    <section id="service-areas" className="py-16 sm:py-24 bg-brand-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="OUR SERVICE LOCATIONS"
          title="Pickup Transportation Across the UAE"
          description="Explore our service-area information across the seven emirates of the United Arab Emirates."
        />

        <HorizontalCarousel
          gridColsDesktop="lg:grid-cols-3 xl:grid-cols-4"
          gridColsTablet="md:grid-cols-2"
        >
          {SERVICE_AREAS.map((area) => (
            <AreaCard key={area.slug} area={area} />
          ))}
        </HorizontalCarousel>

        {/* Availability Confirmation Notice */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-white border border-brand-gray-border max-w-3xl mx-auto shadow-sm">
          <p className="text-xs sm:text-sm text-brand-gray-dark leading-relaxed">
            <span className="font-bold text-brand-navy">Service Availability Note:</span> Dubai is our primary business location. For destinations outside Dubai, pickup and delivery availability and schedules are confirmed directly with the business owner based on vehicle routing.
          </p>
        </div>
      </div>
    </section>
  );
};
