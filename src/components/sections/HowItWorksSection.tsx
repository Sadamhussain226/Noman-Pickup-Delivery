import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PhoneCall, FileText, CheckCircle, ArrowRight, ChevronRight } from 'lucide-react';
import { getWhatsAppAction } from '@/lib/contact';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: PhoneCall,
      title: 'STEP 01 — CONTACT US',
      description: 'Call or WhatsApp Noman Pickup & Delivery at +971 54 547 1075.',
    },
    {
      step: '02',
      icon: FileText,
      title: 'STEP 02 — SHARE YOUR REQUIREMENTS',
      description: 'Tell us your pickup location, destination, cargo details and required pickup capacity.',
    },
    {
      step: '03',
      icon: CheckCircle,
      title: 'STEP 03 — CONFIRM AVAILABILITY',
      description: 'Discuss availability, transportation charges and delivery arrangements directly with the business owner.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="SIMPLE & CONVENIENT"
          title="How to Arrange Your Pickup Transportation"
          description="Arranging pickup transportation is fast, direct, and straightforward with no app signups or complex forms."
        />

        <div className="relative">
          {/* Subtle Horizontal Step Connection Line (Tablet & Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[16%] right-[16%] border-t-2 border-dashed border-brand-orange/30 pointer-events-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              const isLast = idx === steps.length - 1;

              return (
                <div key={item.step} className="relative flex flex-col">
                  <div className="group relative flex flex-col justify-between bg-white rounded-2xl p-6 sm:p-7 border border-brand-gray-border shadow-brand-card hover:shadow-brand-elevated hover:border-brand-orange/50 hover:-translate-y-1 transition-all duration-300 h-full overflow-hidden">
                    {/* Top Subtle Brand Accent Strip */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-navy via-brand-blue to-brand-orange opacity-85 group-hover:opacity-100 transition-opacity"
                    />

                    <div>
                      {/* Top Header: Icon Badge & Architectural Step Number */}
                      <div className="flex items-center justify-between gap-4 mb-6 pt-1">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-brand-navy text-white group-hover:bg-brand-orange transition-colors duration-300 flex items-center justify-center shadow-sm shrink-0">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-brand-blue/10 text-brand-blue border border-brand-blue/20">
                            Step {item.step}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className="text-4xl font-black tracking-tighter text-brand-navy/10 group-hover:text-brand-orange/25 transition-colors duration-300 select-none leading-none"
                        >
                          {item.step}
                        </span>
                      </div>

                      {/* Step Title */}
                      <h3 className="text-base sm:text-lg font-extrabold text-brand-navy mb-2.5 tracking-tight leading-snug group-hover:text-brand-blue transition-colors duration-200">
                        {item.title}
                      </h3>

                      {/* Step Description */}
                      <p className="text-xs sm:text-sm text-brand-gray-dark leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Visual Step Progress Bar */}
                    <div className="mt-6 pt-4 border-t border-brand-gray-border/80 flex items-center justify-between text-[11px] font-bold text-brand-gray">
                      <span className="uppercase tracking-wider text-brand-navy/70">
                        {idx === 0 && 'Call or WhatsApp'}
                        {idx === 1 && 'Route & Cargo Info'}
                        {idx === 2 && 'Direct Confirmation'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-brand-orange">
                        {item.step} / 03
                      </span>
                    </div>
                  </div>

                  {/* Subtle Directional Connector Badge Between Cards (Tablet & Desktop) */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-center w-7 h-7 rounded-full bg-white border border-brand-orange/40 text-brand-orange shadow-sm absolute top-11 left-[calc(100%+1rem)] -translate-x-1/2 z-20"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href={getWhatsAppAction('general')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm sm:text-base shadow-brand-orange transition-transform active:scale-[0.98]"
          >
            <span>Start Step 01: Message on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
