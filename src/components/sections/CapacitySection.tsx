import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CapacityCard } from '@/components/ui/CapacityCard';
import { HorizontalCarousel } from '@/components/ui/HorizontalCarousel';
import { CAPACITY_TIERS } from '@/config/capacities';

export const CapacitySection: React.FC = () => {
  return (
    <section id="capacities" className="py-16 sm:py-24 bg-brand-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="OUR PICKUP CAPACITY"
          title="Choose the Right Pickup Capacity for Your Goods"
          description="Transportation options for different cargo sizes, with a maximum pickup capacity of 3 tons."
        />

        <HorizontalCarousel gridColsDesktop="lg:grid-cols-3" gridColsTablet="md:grid-cols-3">
          {CAPACITY_TIERS.map((tier) => (
            <CapacityCard key={tier.id} tier={tier} />
          ))}
        </HorizontalCarousel>

        {/* Strict Capacity Policy Note */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-brand-gray-dark max-w-2xl mx-auto">
            <span className="font-bold text-brand-navy">Note:</span> We strictly operate vehicles up to 3 tons (3,000 kg). We never transport oversized trailers or freight beyond this limit.
          </p>
        </div>
      </div>
    </section>
  );
};
