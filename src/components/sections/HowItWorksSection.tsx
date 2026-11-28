import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PhoneCall, FileText, CheckCircle, ArrowRight } from 'lucide-react';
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-brand-gray-light border border-brand-gray-border hover:border-brand-orange/40 hover:shadow-brand-card transition-all duration-300 h-full"
              >
                {/* Step Pill */}
                <div className="w-12 h-12 rounded-full bg-brand-orange text-white font-black text-sm flex items-center justify-center mb-6 shadow-brand-orange">
                  {item.step}
                </div>

                <div className="p-3.5 rounded-2xl bg-white shadow-sm border border-brand-gray-border text-brand-blue mb-5">
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-brand-navy mb-3 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-brand-gray-dark leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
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
