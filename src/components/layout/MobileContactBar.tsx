import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { getTelLink, getWhatsAppAction } from '@/lib/contact';

export const MobileContactBar: React.FC = () => {
  return (
    <aside
      aria-label="Quick contact actions"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-brand-navy border-t border-white/15 shadow-[0_-4px_20px_rgba(0,0,0,0.35)] px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
        {/* Direct Call Button */}
        <a
          href={getTelLink()}
          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-brand-blue text-white font-bold text-sm shadow-brand-blue active:scale-[0.97] transition-all"
        >
          <Phone className="w-4 h-4 fill-current" />
          <span>Call Now</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={getWhatsAppAction('general')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-brand-orange text-white font-bold text-sm shadow-brand-orange active:scale-[0.97] transition-all"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>WhatsApp</span>
        </a>
      </div>
    </aside>
  );
};
