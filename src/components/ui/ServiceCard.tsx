import React from 'react';
import Image from 'next/image';
import {
  MapPin,
  Boxes,
  Home,
  Briefcase,
  Layers,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { ServiceItem } from '@/types/business';
import { getWhatsAppAction } from '@/lib/contact';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, React.ElementType> = {
  MapPin,
  Boxes,
  Home,
  Briefcase,
  Layers,
};

const SERVICE_IMAGES: Record<string, { src: string; objectPosition: string }> = {
  'pickup-and-drop': {
    src: '/images/cargo/Image9.jpeg',
    objectPosition: 'object-center',
  },
  'goods-transportation': {
    src: '/images/cargo/Image5.jpeg',
    objectPosition: 'object-[50%_38%]',
  },
  'moving-and-shifting': {
    src: '/images/cargo/Image4.jpeg',
    objectPosition: 'object-center',
  },
  'business-deliveries': {
    src: '/images/cargo/Image6.jpeg',
    objectPosition: 'object-[50%_58%]',
  },
  'general-cargo': {
    src: '/images/cargo/Image1.jpeg',
    objectPosition: 'object-[50%_47%]',
  },
};

export interface ServiceCardProps {
  service: ServiceItem;
  className?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, className }) => {
  const IconComponent = ICON_MAP[service.iconName] || Boxes;
  const whatsappUrl = getWhatsAppAction(service.whatsappTemplateKey);
  const imageConfig = SERVICE_IMAGES[service.id] || {
    src: '/images/cargo/Image9.jpeg',
    objectPosition: 'object-center',
  };

  return (
    <div
      className={cn(
        'group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-brand-navy-light/90 hover:bg-brand-navy-light border border-white/10 hover:border-brand-orange/60 transition-all duration-300 h-full shadow-lg',
        className
      )}
    >
      <div>
        {/* Service Photograph */}
        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-brand-navy-dark border border-white/10 mb-5">
          <Image
            src={imageConfig.src}
            alt={`${service.title} - Noman Pickup & Delivery`}
            fill
            className={cn(
              'object-cover group-hover:scale-105 transition-transform duration-300',
              imageConfig.objectPosition
            )}
            sizes="(max-width: 768px) 85vw, (max-width: 1200px) 33vw, 360px"
          />
        </div>

        {/* Top Icon & Tag */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="p-2.5 rounded-xl bg-brand-orange/15 text-brand-orange border border-brand-orange/30 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
            <IconComponent className="w-5 h-5" />
          </div>
          {service.capacityLimit && (
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/10 text-white/80">
              {service.capacityLimit}
            </span>
          )}
        </div>

        {/* Heading */}
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors duration-200">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-6">
          {service.shortDescription}
        </p>
      </div>

      {/* WhatsApp Enquiry Link */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-between text-xs sm:text-sm font-bold text-brand-orange hover:text-white pt-4 border-t border-white/10 transition-colors"
      >
        <span className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 fill-current" />
          Enquire on WhatsApp
        </span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};
