'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MessageCircle, Menu } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { getTelLink, getWhatsAppAction } from '@/lib/contact';
import { ServiceAreaDropdown } from './ServiceAreaDropdown';
import { MobileNavigation } from './MobileNavigation';
import { cn } from '@/lib/utils';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          isScrolled
            ? 'bg-brand-navy/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
            : 'bg-brand-navy border-b border-white/10 py-4'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* LEFT: Business Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-xl"
            >
              <Image
                src="/images/logo/logo.jpeg"
                alt="Noman Pickup & Delivery"
                width={56}
                height={56}
                priority
                className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 object-contain rounded-xl group-hover:scale-105 transition-transform duration-200"
              />
            </Link>

            {/* CENTER: Navigation Links (Properly Centered) */}
            <nav className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 flex-1 max-w-2xl mx-auto">
              <Link
                href="/"
                className="px-3 py-2 text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                Home
              </Link>
              <Link
                href="/#services"
                className="px-3 py-2 text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                Services
              </Link>
              <Link
                href="/#about"
                className="px-3 py-2 text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                About
              </Link>
              <ServiceAreaDropdown />
              <Link
                href="/#contact"
                className="px-3 py-2 text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* RIGHT: Prominent WhatsApp Contact Button & Direct Phone */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <a
                href={getTelLink()}
                className="flex items-center gap-2 text-xs xl:text-sm font-bold text-white hover:text-brand-blue transition-colors px-2 py-1"
              >
                <Phone className="w-4 h-4 text-brand-blue" />
                <span>{BUSINESS_CONFIG.phoneFormatted}</span>
              </a>

              <a
                href={getWhatsAppAction('general')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm shadow-brand-orange transition-all duration-200 active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Mobile Actions: Call, WhatsApp, Hamburger Menu */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={getWhatsAppAction('general')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Noman Pickup"
                className="p-2 rounded-lg bg-brand-orange text-white shadow-brand-orange"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>

              <a
                href={getTelLink()}
                aria-label="Call Noman Pickup"
                className="p-2 rounded-lg bg-brand-blue text-white shadow-brand-blue"
              >
                <Phone className="w-4 h-4 fill-current" />
              </a>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-brand-orange"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Off-canvas mobile menu */}
      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};
