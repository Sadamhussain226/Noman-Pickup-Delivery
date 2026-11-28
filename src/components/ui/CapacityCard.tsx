import React from 'react';
import Image from 'next/image';
import { Truck, MessageCircle, Phone } from 'lucide-react';
import { CapacityTier } from '@/types/business';
import { getWhatsAppAction, getTelLink } from '@/lib/contact';
import { cn } from '@/lib/utils';

export interface CapacityCardProps {
  tier: CapacityTier;
  className?: string;
}

export const CapacityCard: React.FC<CapacityCardProps> = ({ tier, className }) => {
  const isMax = tier.isMaxCapacity;
  const whatsappUrl = getWhatsAppAction(tier.whatsappTemplateKey);
  const telUrl = getTelLink();

  const placeholderImages: Record<string, string> = {
    '1-ton': '/images/services/1-ton-pickup.svg',
    '2-ton': '/images/services/2-ton-pickup.svg',
    '3-ton': '/images/services/3-ton-pickup.svg',
  };

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between bg-white rounded-2xl p-6 sm:p-7 transition-all duration-300 border h-full',
        isMax
          ? 'border-brand-orange shadow-brand-orange ring-1 ring-brand-orange/40'
          : 'border-brand-gray-border shadow-brand-card hover:shadow-brand-elevated hover:border-brand-blue/50',
        className
      )}
    >
      {isMax && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-orange text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md z-10 whitespace-nowrap">
          Maximum Advertised Capacity (3,000 KG)
        </div>
      )}

      <div>
        {/* Replaceable Pickup Photograph / SVG Visual */}
        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-brand-gray-light border border-brand-gray-border mb-5">
          <Image
            src={placeholderImages[tier.id] || '/images/hero/hero-truck.svg'}
            alt={`${tier.title} - Noman Pickup & Delivery Dubai`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 85vw, (max-width: 1200px) 33vw, 360px"
          />
        </div>

        {/* Capacity Label & Relevant Icon */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-xl font-extrabold text-brand-navy tracking-tight">
            {tier.title}
          </h3>
          <div className="p-2 rounded-lg bg-brand-blue/10 text-brand-blue shrink-0">
            <Truck className="w-5 h-5" />
          </div>
        </div>

        {/* Payload Tag */}
        <div className="inline-flex items-center text-xs font-bold text-brand-orange uppercase tracking-wider mb-3">
          Payload Limit: {tier.capacityKg.toLocaleString()} KG
        </div>

        {/* Short Description */}
        <p className="text-sm text-brand-gray-dark leading-relaxed mb-6">
          {tier.description}
        </p>
      </div>

      {/* Dual Contact Triggers: WhatsApp & Quick Direct Call */}
      <div className="space-y-2 pt-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'w-full inline-flex items-center justify-center gap-2 font-extrabold text-sm px-4 py-3 rounded-xl transition-all duration-200 active:scale-[0.98]',
            isMax
              ? 'bg-brand-orange text-white hover:bg-brand-orange-hover shadow-brand-orange'
              : 'bg-brand-navy text-white hover:bg-brand-navy-light'
          )}
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>Enquire on WhatsApp</span>
        </a>

        <a
          href={telUrl}
          className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold py-2 text-brand-blue hover:text-brand-blue-hover transition-colors"
        >
          <Phone className="w-3.5 h-3.5 fill-current" />
          <span>Or Call Directly</span>
        </a>
      </div>
    </div>
  );
};
