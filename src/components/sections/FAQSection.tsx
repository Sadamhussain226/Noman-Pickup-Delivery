import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { FAQS } from '@/config/faqs';
import { getWhatsAppAction } from '@/lib/contact';

export const FAQSection: React.FC = () => {
  return (
    <section id="faq" className="py-16 sm:py-24 bg-brand-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="FREQUENTLY ASKED QUESTIONS"
          title="Questions About Our Pickup & Delivery Services"
          description="Find quick answers regarding our 3-ton maximum capacity, Dubai and UAE coverage, booking process, and pricing enquiries."
        />

        <FAQAccordion items={FAQS} />

        <div className="mt-12 text-center text-xs sm:text-sm text-brand-gray-dark">
          Have an inquiry not answered above?{' '}
          <a
            href={getWhatsAppAction('general')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-brand-orange hover:underline inline-flex items-center gap-1"
          >
            Chat directly with the business owner on WhatsApp &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};
