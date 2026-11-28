'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X, Phone, MessageCircle, MapPin, Truck } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '@/config/navigation';
import { SERVICE_AREAS } from '@/config/service-areas';
import { BUSINESS_CONFIG } from '@/config/business';
import { getTelLink, getWhatsAppAction } from '@/lib/contact';

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 lg:hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-brand-navy shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-white/10">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-brand-orange text-white">
                <Truck className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-white text-sm tracking-tight">
                NOMAN PICKUP
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="p-5 space-y-1">
            {MAIN_NAV_ITEMS.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="py-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-orange px-3">
                      {item.label} (All 7 Emirates)
                    </span>
                    <div className="mt-2 pl-3 space-y-1 border-l-2 border-brand-orange/30 ml-3">
                      {SERVICE_AREAS.map((area) => (
                        <Link
                          key={area.slug}
                          href={`/service-areas/${area.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-2 py-1.5 px-3 text-sm text-white/80 hover:text-brand-orange rounded-md transition-colors"
                        >
                          <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                          <span>{area.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className="block py-2.5 px-3 text-base font-semibold text-white/90 hover:text-brand-orange hover:bg-white/5 rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-white/10 bg-brand-navy-dark space-y-3">
          <div className="text-xs text-white/60 text-center">
            Max 3 Ton Capacity • Dubai & All 7 Emirates
          </div>
          <a
            href={getWhatsAppAction('general')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-orange text-white font-bold text-sm shadow-brand-orange active:scale-[0.98] transition-transform"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp Quick Quote</span>
          </a>
          <a
            href={getTelLink()}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-blue text-white font-bold text-sm shadow-brand-blue active:scale-[0.98] transition-transform"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Call: {BUSINESS_CONFIG.phoneFormatted}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
