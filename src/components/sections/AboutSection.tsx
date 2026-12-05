import React from 'react';
import Image from 'next/image';
import { CheckCircle2, ShieldCheck, Phone, MessageCircle } from 'lucide-react';
import { getTelLink, getWhatsAppAction } from '@/lib/contact';

export const AboutSection: React.FC = () => {
  const benefitPoints = [
    'Multiple pickup capacity options (1, 2, and 3 tons).',
    'Residential and commercial transportation.',
    'Direct customer communication with no middlemen.',
    'Flexible availability enquiries via Call or WhatsApp.',
    'Pickup and drop transportation tailored to your schedule.',
    'Dubai-focused service with wider UAE coverage.',
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Dark Navy Information Card with Cargo/Pickup Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-brand-navy p-6 sm:p-8 text-white border border-brand-navy-light shadow-2xl relative overflow-hidden">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider mb-5">
                <ShieldCheck className="w-4 h-4 text-brand-orange" />
                <span>Max 3,000 KG Capacity</span>
              </div>

              {/* Pickup Truck & Cargo Visual */}
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-brand-navy-dark border border-white/10 mb-6">
                <Image
                  src="/images/cargo/Image2.jpeg"
                  alt="Noman Pickup & Delivery - Loaded Pickup Trucks Ready for UAE Goods Transportation"
                  fill
                  className="object-cover object-center scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 450px"
                />
              </div>

              <h3 className="text-xl font-extrabold text-white mb-2">
                Dedicated Transportation Solutions
              </h3>
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                Focused exclusively on 1-ton, 2-ton, and 3-ton pickup vehicles to provide agile, accessible, and direct transportation across the UAE.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
                <div>
                  <span className="block text-white/50 text-[10px] uppercase font-bold">Primary Hub</span>
                  <span className="font-bold text-white text-sm">Dubai, UAE</span>
                </div>
                <div>
                  <span className="block text-white/50 text-[10px] uppercase font-bold">Max Weight</span>
                  <span className="font-bold text-brand-orange text-sm">3,000 KG</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Business Introduction */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 bg-brand-orange/10 text-brand-orange border border-brand-orange/20">
              <span className="w-2 h-2 rounded-full bg-brand-orange" />
              <span>YOUR RELIABLE TRANSPORT PARTNER</span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-navy tracking-tight leading-tight mb-5">
              Pickup Truck Transportation Made Simple
            </h2>

            {/* Description */}
            <div className="space-y-4 text-sm sm:text-base text-brand-gray-dark leading-relaxed mb-8">
              <p>
                Noman Pickup &amp; Delivery provides pickup transportation and delivery solutions for individuals, businesses and companies that need to move goods from one location to another.
              </p>
              <p>
                Our service focuses on 1-ton, 2-ton and 3-ton pickup transportation, with a maximum capacity of 3,000 kg.
              </p>
            </div>

            {/* Benefit Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {benefitPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-brand-gray-light/80 border border-brand-gray-border">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-brand-navy leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-brand-gray-border">
              <a
                href={getWhatsAppAction('general')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm shadow-brand-orange transition-transform active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={getTelLink()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-extrabold text-sm shadow-brand-blue transition-transform active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Directly</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
