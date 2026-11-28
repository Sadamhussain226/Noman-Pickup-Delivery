import React from 'react';
import { Phone, MessageCircle, ShieldCheck, MapPin, Clock, CalendarCheck } from 'lucide-react';
import { getTelLink, getWhatsAppAction } from '@/lib/contact';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-brand-navy overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24">
      {/* Subtle Background Lighting & Gradient */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-blue blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-96 h-96 rounded-full bg-brand-orange blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#1878E8_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headlines & High-Conversion CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left order-1">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-brand-orange border border-brand-orange/30 text-[11px] sm:text-xs font-extrabold mb-5 backdrop-blur-sm text-left">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping shrink-0" />
              <span>RELIABLE PICKUP TRANSPORTATION ACROSS THE UAE</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.15] mb-5">
              Reliable <span className="text-brand-orange">3 Ton Pickup</span> Transport &amp; Delivery Services in Dubai
            </h1>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              Need reliable transportation for your goods? Noman Pickup &amp; Delivery provides 1-ton, 2-ton and 3-ton pickup transportation, goods delivery, moving and shifting solutions for residential and commercial customers across Dubai and selected UAE service areas.
            </p>

            {/* Action Buttons: Call Now, WhatsApp Us, Check Availability */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
              {/* Primary CTA: Call Now */}
              <a
                href={getTelLink()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-extrabold text-sm sm:text-base shadow-brand-blue active:scale-[0.98] transition-all duration-200"
              >
                <Phone className="w-5 h-5 fill-current" />
                <span>Call Now</span>
              </a>

              {/* Secondary CTA: WhatsApp Us */}
              <a
                href={getWhatsAppAction('general')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm sm:text-base shadow-brand-orange active:scale-[0.98] transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>WhatsApp Us</span>
              </a>

              {/* Additional CTA: Check Availability */}
              <a
                href={getWhatsAppAction('availability')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 active:scale-[0.98] transition-all duration-200"
              >
                <CalendarCheck className="w-4 h-4 text-brand-orange" />
                <span>Check Availability</span>
              </a>
            </div>

            {/* Micro Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-white/10 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 text-white/90 bg-white/5 sm:bg-transparent p-2.5 sm:p-0 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-white">Max Capacity</span>
                  <span className="text-[11px] text-white/60">Strict 3,000 KG</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-white/90 bg-white/5 sm:bg-transparent p-2.5 sm:p-0 rounded-xl">
                <Clock className="w-5 h-5 text-brand-blue shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-white">Rapid Dispatch</span>
                  <span className="text-[11px] text-white/60">Dubai Central</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-white/90 bg-white/5 sm:bg-transparent p-2.5 sm:p-0 rounded-xl">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-white">7 Emirates</span>
                  <span className="text-[11px] text-white/60">UAE Coverage</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Container */}
          <div className="lg:col-span-5 relative order-2">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl bg-gradient-to-b from-brand-navy-light to-brand-navy p-5 sm:p-7 border border-white/15 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
                    Commercial Fleet
                  </span>
                  <span className="text-xs font-semibold text-white/70">
                    Dubai, UAE
                  </span>
                </div>

                {/* Hero Truck Graphics Illustration / Replaceable Placeholder */}
                <div className="relative w-full aspect-[4/3] rounded-2xl bg-brand-navy-dark/90 border border-white/10 flex flex-col items-center justify-center p-6 text-center overflow-hidden my-3 group">
                  <div className="w-18 h-18 rounded-2xl bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center text-brand-orange mb-3 group-hover:scale-105 transition-transform duration-300">
                    <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24">
                      <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                    </svg>
                  </div>
                  <h3 className="text-white font-extrabold text-base sm:text-lg mb-1">
                    Noman 3 Ton Pickup Truck
                  </h3>
                  <p className="text-xs text-white/70 max-w-xs">
                    Heavy-duty 1T, 2T, and 3T pickup trucks ready for fast dispatch across Dubai and the UAE.
                  </p>
                </div>

                {/* Bottom Specifications Bar */}
                <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/10 text-xs">
                  <div className="bg-white/5 rounded-xl p-2.5">
                    <span className="block text-white/50 text-[10px] uppercase font-bold">Maximum Payload</span>
                    <span className="text-white font-bold text-sm">3,000 KG (3 Tons)</span>
                  </div>
                  <div className="bg-white/5 rounded-xl p-2.5">
                    <span className="block text-white/50 text-[10px] uppercase font-bold">Direct Booking</span>
                    <span className="text-brand-orange font-bold text-sm">No Middleman Fees</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
