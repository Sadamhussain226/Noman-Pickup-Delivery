import React from 'react';
import Link from 'next/link';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { ServiceArea } from '@/types/service-area';
import { cn } from '@/lib/utils';

export interface AreaCardProps {
  area: ServiceArea;
  className?: string;
}

export const AreaCard: React.FC<AreaCardProps> = ({ area, className }) => {
  const isDubai = area.slug === 'dubai';

  return (
    <div
      className={cn(
        'group flex flex-col justify-between p-6 rounded-2xl bg-white border border-brand-gray-border shadow-brand-card hover:shadow-brand-elevated hover:border-brand-blue/50 transition-all duration-300 h-full',
        isDubai ? 'ring-1 ring-brand-orange/40 border-brand-orange/40' : '',
        className
      )}
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-1.5 text-brand-orange font-bold text-xs uppercase tracking-wider">
            <MapPin className="w-4 h-4 shrink-0 text-brand-orange" />
            <span>{isDubai ? 'Primary Hub' : 'UAE Service Area'}</span>
          </div>
          {area.arabicName && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-brand-gray-light text-brand-gray-dark font-sans">
              {area.arabicName}
            </span>
          )}
        </div>

        {/* Emirate Name */}
        <h3 className="text-xl font-extrabold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
          {area.name}
        </h3>

        {/* Transit & Availability Note */}
        <div className="flex items-center gap-1.5 text-xs text-brand-gray mb-3.5">
          <Clock className="w-3.5 h-3.5 text-brand-blue shrink-0" />
          <span>{isDubai ? 'Main Operational Fleet Base' : 'Subject to Schedule Confirmation'}</span>
        </div>

        {/* Short Relevant Description */}
        <p className="text-xs sm:text-sm text-brand-gray-dark leading-relaxed mb-6">
          {area.tagline}
        </p>
      </div>

      {/* Explore Services Link */}
      <Link
        href={`/service-areas/${area.slug}`}
        className="inline-flex items-center justify-between font-bold text-xs sm:text-sm text-brand-navy group-hover:text-brand-orange pt-4 border-t border-brand-gray-light transition-colors"
      >
        <span>Explore Services</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};
