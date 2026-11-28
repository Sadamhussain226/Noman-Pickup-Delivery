import { BUSINESS_CONFIG } from '@/config/business';
import { generateWhatsAppLink } from './whatsapp';
import { WhatsAppTemplateKey } from '@/config/whatsapp-templates';

/**
 * Returns a standardized tel: protocol URL for native telephone dialing.
 * Ensures clicking opens the mobile device's phone dialer.
 */
export function getTelLink(): string {
  return `tel:${BUSINESS_CONFIG.phone}`;
}

/**
 * Returns an email mailto: protocol URL that opens the customer's native email client
 * with the prefilled subject and structured enquiry body.
 */
export function getMailtoLink(subject?: string, details?: string): string {
  const email = BUSINESS_CONFIG.email;
  const prefilledSubject = subject || `Pickup Transportation Enquiry — Noman Pickup & Delivery`;

  const prefilledBody =
    details ||
    `Hello Noman Pickup & Delivery,\n\nI would like to enquire about your transportation services.\n\nMy Name:\nContact Number:\nPickup Location:\nDestination:\nRequired Pickup Capacity (1 Ton / 2 Ton / 3 Ton):\nCargo Details:\nPreferred Date:\nAdditional Requirements:\n\nPlease let me know your availability and transportation charges.\n\nThank you.`;

  return `mailto:${email}?subject=${encodeURIComponent(prefilledSubject)}&body=${encodeURIComponent(prefilledBody)}`;
}

/**
 * Helper to return an encoded WhatsApp deep-link URL.
 */
export function getWhatsAppAction(templateKey: WhatsAppTemplateKey = 'general', param?: string): string {
  return generateWhatsAppLink(templateKey, param);
}
