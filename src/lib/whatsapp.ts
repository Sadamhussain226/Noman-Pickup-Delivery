import { BUSINESS_CONFIG } from '@/config/business';
import { WHATSAPP_TEMPLATES, WhatsAppTemplateKey } from '@/config/whatsapp-templates';

/**
 * Generates a clean, fully encoded WhatsApp deep-link URL directed to Noman Pickup & Delivery.
 */
export function generateWhatsAppLink(
  templateKey: WhatsAppTemplateKey = 'general',
  param?: string
): string {
  const baseNumber = BUSINESS_CONFIG.whatsappClean;
  const templateFn = WHATSAPP_TEMPLATES[templateKey] || WHATSAPP_TEMPLATES.general;
  const message = templateFn(param);
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(message)}`;
}
