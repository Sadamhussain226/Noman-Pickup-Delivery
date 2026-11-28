import { WhatsAppTemplateKey } from '@/config/whatsapp-templates';

export interface BusinessConfig {
  name: string;
  tagline: string;
  phone: string;
  phoneFormatted: string;
  whatsapp: string;
  whatsappClean: string;
  email: string;
  location: {
    city: string;
    country: string;
    emirates: string[];
    fleetYardNote: string;
  };
  maxCapacityTons: 3;
  maxCapacityKg: 3000;
  operatingHours: string;
  startingRateNote: string;
  features: string[];
}

export interface CapacityTier {
  id: '1-ton' | '2-ton' | '3-ton';
  title: string;
  shortTitle: string;
  capacityKg: number;
  capacityTons: number;
  approxDimensions: string;
  idealFor: string[];
  description: string;
  isMaxCapacity?: boolean;
  whatsappTemplateKey: WhatsAppTemplateKey;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  iconName: string;
  capacityLimit?: string;
  highlightBadge?: string;
  idealFor: string[];
  whatsappTemplateKey: WhatsAppTemplateKey;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'booking' | 'capacity' | 'pricing' | 'areas';
}

