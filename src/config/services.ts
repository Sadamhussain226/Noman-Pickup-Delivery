import { ServiceItem } from '@/types/business';

export const SERVICES: ServiceItem[] = [
  {
    id: 'pickup-and-drop',
    title: 'Pickup & Drop',
    shortDescription:
      'Direct point-to-point transportation for individual items, retail purchases, and urgent deliveries from your location straight to the destination.',
    detailedDescription:
      'Our dedicated pickup and drop solution ensures prompt, direct transport with no co-loading delays. Ideal for store collections, residential single items, and urgent deliveries.',
    iconName: 'MapPin',
    capacityLimit: '1–3 Ton Capacity',
    idealFor: ['Store-to-Door Delivery', 'Marketplace Purchases', 'Urgent Town Drops'],
    whatsappTemplateKey: 'pickupDrop',
  },
  {
    id: 'goods-transportation',
    title: 'Goods Transportation',
    shortDescription:
      'Dependable transportation for commercial goods, wholesale inventory, store supplies, and trading stock across Dubai and the UAE.',
    detailedDescription:
      'Safe, punctual goods transit tailored for local businesses, shops, and distributors requiring reliable transport for commercial products within the 3-ton weight ceiling.',
    iconName: 'Boxes',
    capacityLimit: 'Up to 3,000 KG',
    idealFor: ['Wholesale Stock', 'Retail Merchandise', 'Commercial Supplies'],
    whatsappTemplateKey: 'goodsTransport',
  },
  {
    id: 'moving-and-shifting',
    title: 'Moving & Shifting',
    shortDescription:
      'Careful residential and office moving for furniture, household items, electronics, and office equipment with attentive handling.',
    detailedDescription:
      'Relocating to a new apartment or office? Our 1, 2, and 3-ton pickup trucks provide secure transport for beds, sofas, cabinets, and appliances with protective care.',
    iconName: 'Home',
    capacityLimit: '1–3 Ton Capacity',
    highlightBadge: 'Residential & Office',
    idealFor: ['Apartment Moves', 'Office Furniture', 'Appliance Shifting'],
    whatsappTemplateKey: 'movingShifting',
  },
  {
    id: 'business-deliveries',
    title: 'Business Deliveries',
    shortDescription:
      'Regular and on-demand delivery solutions for companies, contractors, event managers, and corporate establishments.',
    detailedDescription:
      'A practical logistics partner for corporate deliveries, event equipment transit, catering materials, and construction hardware deliveries across Dubai.',
    iconName: 'Briefcase',
    capacityLimit: 'Up to 3 Tons',
    idealFor: ['Corporate Distribution', 'Event Logistics', 'Contractor Materials'],
    whatsappTemplateKey: 'businessDelivery',
  },
  {
    id: 'general-cargo',
    title: 'General Cargo Transportation',
    shortDescription:
      'Versatile cargo transportation for palletized items, packaged supplies, crated equipment, and general commercial freight.',
    detailedDescription:
      'We transport general dry cargo and crated equipment within legal road parameters up to 3 tons, secured with proper industrial tie-downs for safe transit.',
    iconName: 'Layers',
    capacityLimit: 'Up to 3,000 KG',
    highlightBadge: 'Max 3,000 KG',
    idealFor: ['Palletized Freight', 'Crated Equipment', 'General Supplies'],
    whatsappTemplateKey: 'general',
  },
];
