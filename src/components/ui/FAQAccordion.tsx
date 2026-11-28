'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '@/types/business';
import { cn } from '@/lib/utils';

export interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items, className }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className={cn('space-y-4 max-w-3xl mx-auto', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="rounded-2xl border border-brand-gray-border bg-white overflow-hidden transition-all duration-200 shadow-sm hover:border-brand-blue/30"
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between text-left p-5 sm:p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <span className="font-bold text-base sm:text-lg text-brand-navy pr-4">
                {item.question}
              </span>
              <span
                className={cn(
                  'p-2 rounded-full bg-brand-gray-light text-brand-navy shrink-0 transition-transform duration-300',
                  isOpen ? 'rotate-180 bg-brand-orange text-white' : ''
                )}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            <div
              className={cn(
                'grid transition-all duration-300 ease-in-out px-5 sm:px-6',
                isOpen ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] pb-0 opacity-0'
              )}
            >
              <div className="overflow-hidden text-sm sm:text-base text-brand-gray-dark leading-relaxed border-t border-brand-gray-light/60 pt-4">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
