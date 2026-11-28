import { BusinessConfig } from '@/types/business';

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'NOMAN PICKUP & DELIVERY',
  tagline: 'Reliable Pickup & Goods Transportation Across Dubai & All 7 UAE Emirates',
  phone: '+971545471075',
  phoneFormatted: '+971 54 547 1075',
  whatsapp: '+971545471075',
  whatsappClean: '971545471075',
  email: 'nomaankhan795@gmail.com',
  location: {
    city: 'Dubai',
    country: 'United Arab Emirates',
    emirates: [
      'Dubai',
      'Abu Dhabi',
      'Sharjah',
      'Ajman',
      'Umm Al Quwain',
      'Ras Al Khaimah',
      'Fujairah',
    ],
    fleetYardNote: 'Centrally dispatched from Dubai to all UAE destinations',
  },
  maxCapacityTons: 3,
  maxCapacityKg: 3000,
  operatingHours: 'Daily / 24/7 Dispatch Available',
  startingRateNote: 'Transparent & competitive rates — Instant quotation via WhatsApp or Direct Call',
  features: [
    'Strict 3-Ton Max Capacity Guarantee',
    'Rapid Response & Dispatch Across UAE',
    'Experienced Drivers Familiar with All Routes',
    'Clean, Well-Maintained Commercial Fleet',
    'Careful Goods Handling & Protective Transit',
    'Direct Communication — No Middleman Overhead',
  ],
};
