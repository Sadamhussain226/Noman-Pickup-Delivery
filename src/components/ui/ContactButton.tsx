import React from 'react';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getTelLink, getMailtoLink, getWhatsAppAction } from '@/lib/contact';
import { WhatsAppTemplateKey } from '@/config/whatsapp-templates';

export interface ContactButtonProps {
  channel: 'whatsapp' | 'phone' | 'email';
  templateKey?: WhatsAppTemplateKey;
  templateParam?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  channel,
  templateKey = 'general',
  templateParam,
  size = 'md',
  label,
  className,
}) => {
  const sizeClasses = {
    sm: 'text-xs px-3 py-2 gap-1.5 min-h-[36px]',
    md: 'text-sm sm:text-base px-5 py-3 gap-2 min-h-[44px]',
    lg: 'text-base sm:text-lg px-6 py-3.5 gap-2.5 min-h-[50px]',
  };

  if (channel === 'whatsapp') {
    const href = getWhatsAppAction(templateKey, templateParam);
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'inline-flex items-center justify-center font-semibold rounded-lg bg-brand-orange text-white hover:bg-brand-orange-hover shadow-brand-orange transition-all duration-200 active:scale-[0.98]',
          sizeClasses[size],
          className
        )}
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span>{label || 'WhatsApp Us'}</span>
      </a>
    );
  }

  if (channel === 'phone') {
    return (
      <a
        href={getTelLink()}
        className={cn(
          'inline-flex items-center justify-center font-semibold rounded-lg bg-brand-blue text-white hover:bg-brand-blue-hover shadow-brand-blue transition-all duration-200 active:scale-[0.98]',
          sizeClasses[size],
          className
        )}
      >
        <Phone className="w-5 h-5 fill-current" />
        <span>{label || 'Call Now'}</span>
      </a>
    );
  }

  return (
    <a
      href={getMailtoLink()}
      className={cn(
        'inline-flex items-center justify-center font-semibold rounded-lg bg-brand-navy text-white hover:bg-brand-navy-light border border-white/10 transition-all duration-200 active:scale-[0.98]',
        sizeClasses[size],
        className
      )}
    >
      <Mail className="w-5 h-5" />
      <span>{label || 'Email Enquiry'}</span>
    </a>
  );
};
