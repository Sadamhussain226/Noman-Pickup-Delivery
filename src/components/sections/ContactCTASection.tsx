import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { getTelLink, getMailtoLink, getWhatsAppAction } from '@/lib/contact';

export const ContactCTASection: React.FC = () => {
  return (
    <section id="contact" className="relative py-16 sm:py-24 bg-brand-navy overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-brand-blue blur-3xl" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-orange blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-brand-navy-light to-brand-navy-dark border border-white/15 p-8 sm:p-12 lg:p-16 shadow-2xl text-center">
          <div className="max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-brand-orange/15 text-brand-orange border border-brand-orange/30">
              <ShieldCheck className="w-4 h-4 text-brand-orange" />
              <span>Direct Business Owner Communication</span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              Need a Reliable Pickup Truck for Your Goods?
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-white/80 leading-relaxed">
              Contact Noman Pickup &amp; Delivery to discuss your cargo, pickup location, destination and transportation requirements.
            </p>
          </div>

          {/* 3 Direct Contact Action Buttons: Call Now, WhatsApp Now, Email Us */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto mb-10">
            {/* Call Now */}
            <a
              href={getTelLink()}
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 hover:bg-brand-blue border border-white/10 hover:border-brand-blue text-white transition-all duration-300 group shadow-lg"
            >
              <div className="p-3.5 rounded-2xl bg-brand-blue group-hover:bg-white text-white group-hover:text-brand-blue mb-4 transition-colors">
                <Phone className="w-7 h-7 fill-current" />
              </div>
              <h3 className="font-extrabold text-lg mb-1">Call Now</h3>
              <p className="text-xs text-white/70 group-hover:text-white/90 mb-3">
                {BUSINESS_CONFIG.phoneFormatted}
              </p>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-blue group-hover:text-white flex items-center gap-1">
                Direct Call <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* WhatsApp Now */}
            <a
              href={getWhatsAppAction('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 hover:bg-brand-orange border border-white/10 hover:border-brand-orange text-white transition-all duration-300 group shadow-lg ring-1 ring-brand-orange/30"
            >
              <div className="p-3.5 rounded-2xl bg-brand-orange group-hover:bg-white text-white group-hover:text-brand-orange mb-4 transition-colors">
                <MessageCircle className="w-7 h-7 fill-current" />
              </div>
              <h3 className="font-extrabold text-lg mb-1">WhatsApp Now</h3>
              <p className="text-xs text-white/70 group-hover:text-white/90 mb-3">
                Fastest response for quotes &amp; availability
              </p>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange group-hover:text-white flex items-center gap-1">
                Chat on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Email Us */}
            <a
              href={getMailtoLink()}
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 text-white transition-all duration-300 group shadow-lg"
            >
              <div className="p-3.5 rounded-2xl bg-white/10 group-hover:bg-white text-white group-hover:text-brand-navy mb-4 transition-colors">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="font-extrabold text-lg mb-1">Email Us</h3>
              <p className="text-xs text-white/70 group-hover:text-white/90 mb-3">
                {BUSINESS_CONFIG.email}
              </p>
              <span className="text-xs font-bold uppercase tracking-wider text-white/80 group-hover:text-white flex items-center gap-1">
                Send Email Enquiry <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          {/* Reassurance Notice */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-white/60 pt-6 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-orange" />
              Dubai Main Hub &amp; Selected UAE Coverage
            </span>
            <span>•</span>
            <span>Max 3 Tons (3,000 KG)</span>
            <span>•</span>
            <span>Zero Brokerage Fees</span>
          </div>
        </div>
      </div>
    </section>
  );
};
