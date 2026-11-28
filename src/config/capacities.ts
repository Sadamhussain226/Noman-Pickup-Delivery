import { CapacityTier } from '@/types/business';

export const CAPACITY_TIERS: CapacityTier[] = [
  {
    id: '1-ton',
    title: '1 TON PICKUP',
    shortTitle: '1 Ton Pickup',
    capacityKg: 1000,
    capacityTons: 1,
    approxDimensions: '8 ft (L) x 4.5 ft (W)',
    description:
      'Suitable for smaller goods, individual items and lighter transportation requirements.',
    idealFor: [
      'Studio / Single-Room Furniture',
      'Small Electrical Appliances',
      'Retail Inventory & Cartons',
      'Urgent Same-Day City Drops',
    ],
    whatsappTemplateKey: 'pickup1Ton',
  },
  {
    id: '2-ton',
    title: '2 TON PICKUP',
    shortTitle: '2 Ton Pickup',
    capacityKg: 2000,
    capacityTons: 2,
    approxDimensions: '10 ft (L) x 5.5 ft (W)',
    description:
      'A practical option for medium-sized cargo and residential or commercial transportation.',
    idealFor: [
      '1-Bedroom Apartment Items',
      'Office Desks & Equipment',
      'Exhibition & Event Materials',
      'Wholesale & Commercial Supplies',
    ],
    whatsappTemplateKey: 'pickup2Ton',
  },
  {
    id: '3-ton',
    title: '3 TON PICKUP',
    shortTitle: '3 Ton Pickup (Max)',
    capacityKg: 3000,
    capacityTons: 3,
    approxDimensions: '14 ft (L) x 6.5 ft (W)',
    isMaxCapacity: true,
    description:
      'Our maximum advertised capacity for larger cargo transportation requirements up to 3,000 kg.',
    idealFor: [
      'Full Apartment & Villa Relocation',
      'Heavy Palletized Cargo',
      'Bulk Commercial Shipments',
      'Cross-Emirate Transit Across UAE',
    ],
    whatsappTemplateKey: 'pickup3Ton',
  },
];
