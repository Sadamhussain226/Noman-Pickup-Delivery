import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MessageCircle, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { SITE_CONFIG } from '@/config/site';
import { getTelLink, getMailtoLink, getWhatsAppAction } from '@/lib/contact';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy-dark text-white border-t border-white/10 pt-8 sm:pt-10 md:pt-12 pb-20 sm:pb-22 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid: 2-column mobile structure to cut height in half, 2-col tablet, 4-col desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-6 lg:gap-10 pb-6 sm:pb-8 md:pb-10 border-b border-white/10">
          {/* Column 1: Brand & Bio (Full width on mobile, 1 col on tablet/desktop) */}
          <div className="col-span-2 md:col-span-1">
            {/* Business Logo */}
            <Link
              href="/"
              className="inline-flex items-center mb-2.5 sm:mb-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-xl"
            >
              <Image
                src="/images/logo/logo.jpeg"
                alt="Noman Pickup & Delivery"
                width={64}
                height={64}
                className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 object-contain rounded-xl group-hover:scale-105 transition-transform duration-200"
              />
            </Link>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-3 sm:mb-4 max-w-sm">
              Noman Pickup &amp; Delivery provides 1-ton, 2-ton and 3-ton pickup transportation, goods delivery, moving and shifting solutions for residential and commercial customers across Dubai and the UAE.
            </p>

            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-brand-navy-light border border-white/10 text-[11px] sm:text-xs font-semibold text-brand-orange">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange shrink-0" />
              <span>Strict 3-Ton Max Capacity</span>
            </div>
          </div>

          {/* Column 2: Our Services (Col 1 on mobile, 1 col on tablet/desktop) */}
          <div className="col-span-1">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white mb-2 sm:mb-4">
              Our Services
            </h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-white/70">
              <li>
                <Link href="/#services" className="hover:text-brand-orange transition-colors">
                  Pickup &amp; Drop
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-brand-orange transition-colors">
                  Goods Transport
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-brand-orange transition-colors">
                  Moving &amp; Shifting
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-brand-orange transition-colors">
                  Business Deliveries
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-brand-orange transition-colors">
                  General Cargo
                </Link>
              </li>
              <li>
                <Link href="/#capacities" className="hover:text-brand-orange transition-colors">
                  1, 2 &amp; 3 Ton Pickups
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas (Col 2 on mobile, 1 col on tablet/desktop) */}
          <div className="col-span-1">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white mb-2 sm:mb-4">
              Service Areas
            </h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-white/70">
              <li>
                <Link href="/service-areas/dubai" className="hover:text-brand-orange transition-colors font-semibold text-white">
                  Dubai (Main Hub)
                </Link>
              </li>
              <li>
                <Link href="/service-areas/abu-dhabi" className="hover:text-brand-orange transition-colors">
                  Abu Dhabi
                </Link>
              </li>
              <li>
                <Link href="/service-areas/sharjah" className="hover:text-brand-orange transition-colors">
                  Sharjah
                </Link>
              </li>
              <li>
                <Link href="/service-areas/ajman" className="hover:text-brand-orange transition-colors">
                  Ajman
                </Link>
              </li>
              <li>
                <Link href="/service-areas/umm-al-quwain" className="hover:text-brand-orange transition-colors">
                  Umm Al Quwain
                </Link>
              </li>
              <li>
                <Link href="/service-areas/ras-al-khaimah" className="hover:text-brand-orange transition-colors">
                  Ras Al Khaimah
                </Link>
              </li>
              <li>
                <Link href="/service-areas/fujairah" className="hover:text-brand-orange transition-colors">
                  Fujairah
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact (Full width on mobile, 1 col on tablet/desktop) */}
          <div className="col-span-2 md:col-span-1 pt-2 sm:pt-0">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white mb-2 sm:mb-4">
              Direct Contact
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2 sm:gap-3 text-xs sm:text-sm">
              <li>
                <a
                  href={getTelLink()}
                  className="flex items-center gap-2 text-white/80 hover:text-brand-blue transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-blue shrink-0" />
                  <span>{BUSINESS_CONFIG.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppAction('general')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/80 hover:text-brand-orange transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange shrink-0 fill-current" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={getMailtoLink()}
                  className="flex items-center gap-2 text-white/80 hover:text-brand-orange transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange shrink-0" />
                  <span>{BUSINESS_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/60 pt-0.5">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-blue shrink-0" />
                <span>Dubai, United Arab Emirates</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Center-aligned Copyright & Developer Credit in a single horizontal line */}
        <div className="pt-4 sm:pt-6 flex flex-wrap items-center justify-center text-center gap-x-2 gap-y-1 text-[11px] sm:text-xs text-white/60">
          <span>
            
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}
          </span>
          <span className="inline-flex items-center gap-1">
            <span>Developed by</span>
            <a
              href={SITE_CONFIG.developer.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-brand-orange hover:text-brand-orange-hover hover:underline transition-colors"
            >
              {SITE_CONFIG.developer.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
