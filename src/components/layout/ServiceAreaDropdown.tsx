'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, MapPin } from 'lucide-react';
import { SERVICE_AREAS } from '@/config/service-areas';
import { cn } from '@/lib/utils';

export const ServiceAreaDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-white/90 hover:text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange"
      >
        <span>Service Areas</span>
        <ChevronDown
          className={cn('w-4 h-4 text-brand-orange transition-transform duration-200', isOpen && 'rotate-180')}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className="absolute left-0 mt-2 w-64 rounded-xl bg-brand-navy-dark border border-white/10 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
        >
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-orange border-b border-white/10 mb-1">
            All 7 UAE Emirates
          </div>
          {SERVICE_AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/service-areas/${area.slug}`}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-3 py-2 text-xs sm:text-sm text-white/80 hover:text-white hover:bg-brand-navy-light transition-colors group"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-orange group-hover:scale-110 transition-transform" />
                <span>{area.name}</span>
              </div>
              <span className="text-[11px] text-white/40">{area.transitTimeFromDubai.split(' ')[0]}</span>
            </Link>
          ))}
          <div className="border-t border-white/10 mt-1 pt-1.5 px-3">
            <Link
              href="/#service-areas"
              onClick={() => setIsOpen(false)}
              className="block text-center text-xs font-semibold text-brand-orange hover:underline py-1"
            >
              View Full Route Details &rarr;
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
