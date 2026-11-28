import React from 'react';
import { Truck, PackageCheck, Building2, MapPin } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const benefits = [
    {
      icon: Truck,
      title: '1–3 Ton Pickup Capacity',
      description: 'Strictly up to 3,000 kg maximum capacity for safe, dedicated transit.',
    },
    {
      icon: PackageCheck,
      title: 'Reliable Goods Transportation',
      description: 'Careful handling for commercial merchandise, cartons, and cargo.',
    },
    {
      icon: Building2,
      title: 'Residential & Business Deliveries',
      description: 'Serving homeowners, tenants, retail shops, and corporate clients.',
    },
    {
      icon: MapPin,
      title: 'UAE Service Coverage',
      description: 'Centrally based in Dubai with coverage across selected UAE destinations.',
    },
  ];

  return (
    <section className="relative z-10 bg-white border-y border-brand-gray-border py-7 sm:py-9 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-brand-orange/10 text-brand-orange shrink-0 border border-brand-orange/20">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-brand-navy mb-1 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-brand-gray-dark leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
