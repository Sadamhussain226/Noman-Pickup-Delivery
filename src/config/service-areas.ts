import { ServiceArea } from '@/types/service-area';

export const SERVICE_AREAS: ServiceArea[] = [
  {
    slug: 'dubai',
    name: 'Dubai',
    arabicName: 'دبي',
    tagline: 'Main Fleet Hub & Rapid 24/7 Dispatch Across All Dubai Districts',
    keyHubs: [
      'Al Quoz Industrial Area',
      'Deira & Bur Dubai',
      'Jebel Ali & DIP',
      'Business Bay & Downtown',
      'Ras Al Khor',
      'Dubai Marina & JLT',
      'Silicon Oasis & International City',
    ],
    keyRoutes: ['Sheikh Zayed Road (E11)', 'Al Khail Road (E44)', 'Sheikh Mohammed Bin Zayed Road (E311)', 'Emirates Road (E611)'],
    transitTimeFromDubai: 'Immediate / 15-45 Minutes Dispatch',
    description:
      'As our primary headquarters and fleet depot, Dubai enjoys the fastest dispatch response times. We cover all residential, commercial, and industrial clusters with 1 Ton, 2 Ton, and 3 Ton pickups on immediate notice.',
    pickupSpecialties: [
      'Rapid studio & villa furniture shifting',
      'Warehouse transfers in Al Quoz & Ras Al Khor',
      'Commercial store replenishment across major malls',
      'Daily scheduled business deliveries',
    ],
    popularServices: [
      '1 Ton & 3 Ton Pickup Dubai',
      'Dubai Home Moving & Shifting',
      'Jebel Ali to City Cargo Transit',
    ],
  },
  {
    slug: 'abu-dhabi',
    name: 'Abu Dhabi',
    arabicName: 'أبوظبي',
    tagline: 'Direct Highway Transit Between Dubai and the Capital',
    keyHubs: ['Mussafah Industrial Area', 'Khalidiya', 'Al Reem Island', 'Yas Island', 'Mohammed Bin Zayed City', 'ICAD'],
    keyRoutes: ['Sheikh Maktoum Bin Rashid Road (E11)', 'Abu Dhabi - Al Ain Road (E22)'],
    transitTimeFromDubai: 'Approx. 75 - 90 Minutes Transit',
    description:
      'We run daily transport routes between Dubai and Abu Dhabi. Whether transferring business stock to Mussafah or moving household furniture to Al Reem Island, our 1, 2, and 3-ton pickups ensure secure long-distance transit.',
    pickupSpecialties: [
      'Inter-emirate commercial pallet deliveries',
      'Residential moves between Dubai and Abu Dhabi',
      'Industrial materials supply to Mussafah',
    ],
    popularServices: [
      '3 Ton Pickup Dubai to Abu Dhabi',
      'Mussafah Industrial Cargo Transit',
      'Inter-Emirate House Relocation',
    ],
  },
  {
    slug: 'sharjah',
    name: 'Sharjah',
    arabicName: 'الشارقة',
    tagline: 'High-Frequency Goods Transportation & Residential Shifting',
    keyHubs: ['Industrial Areas 1-18', 'Al Nahda', 'Al Majaz', 'Muwaileh Commercial', 'SAIF Zone'],
    keyRoutes: ['Al Ittihad Road (E11)', 'Sheikh Mohammed Bin Zayed Road (E311)', 'Emirates Road (E611)'],
    transitTimeFromDubai: 'Approx. 20 - 45 Minutes (Traffic Dependent)',
    description:
      'Sharjah is one of our most active commercial corridors. With 18 active industrial areas and dense residential districts, we offer regular pickup runs for goods, hardware, and furniture shifting.',
    pickupSpecialties: [
      'Industrial area warehouse transfers',
      'Cross-border Dubai-Sharjah commercial logistics',
      'Affordable home moving for families and individuals',
    ],
    popularServices: [
      '1 Ton & 2 Ton Pickup Sharjah',
      'Sharjah Industrial Area Cargo Transfer',
      'Dubai to Sharjah Furniture Shifting',
    ],
  },
  {
    slug: 'ajman',
    name: 'Ajman',
    arabicName: 'عجمان',
    tagline: 'Punctual Pickup Transport for Homes, Factories & Retailers',
    keyHubs: ['Ajman Industrial Areas 1 & 2', 'Al Nuaimiya', 'Al Rashidiya', 'Al Jurf', 'Ajman Free Zone'],
    keyRoutes: ['Sheikh Mohammed Bin Zayed Road (E311)', 'Emirates Road (E611)'],
    transitTimeFromDubai: 'Approx. 35 - 55 Minutes',
    description:
      'Our pickup drivers frequently serve Ajman for both residential shifting and factory merchandise deliveries. We navigate Al Jurf and Ajman Industrial with ease, delivering up to 3 tons safely.',
    pickupSpecialties: [
      'Factory goods and packaging distribution',
      'Residential flat shifting across Al Nuaimiya and Al Rashidiya',
      'Retail goods transport from Dubai trading hubs',
    ],
    popularServices: [
      '3 Ton Pickup Ajman',
      'Ajman Industrial Goods Shifting',
      'Apartment Moving to/from Dubai',
    ],
  },
  {
    slug: 'umm-al-quwain',
    name: 'Umm Al Quwain',
    arabicName: 'أم القيوين',
    tagline: 'Reliable Light Cargo & Shifting Services in UAQ',
    keyHubs: ['UAQ Industrial Area', 'Al Salama', 'Al Raas', 'Old Town', 'UAQ Free Trade Zone'],
    keyRoutes: ['E11 Coastal Highway', 'Emirates Road (E611)'],
    transitTimeFromDubai: 'Approx. 50 - 65 Minutes',
    description:
      'Connecting Umm Al Quwain with Dubai and the northern emirates. Our 1-ton, 2-ton, and 3-ton pickups handle construction equipment, consumer goods, and personal shifting with dependable scheduling.',
    pickupSpecialties: [
      'Building materials and hardware delivery',
      'Direct warehouse shipments from Dubai suppliers',
      'Residential moves to coastal communities',
    ],
    popularServices: [
      'Pickup Transport UAQ',
      'Dubai to Umm Al Quwain Cargo Delivery',
      'UAQ Residential Shifting',
    ],
  },
  {
    slug: 'ras-al-khaimah',
    name: 'Ras Al Khaimah',
    arabicName: 'رأس الخيمة',
    tagline: 'Commercial Cargo & Shifting to the Northernmost Hub',
    keyHubs: ['Al Hamra Village', 'Al Nakheel', 'Al Ghail Industrial', 'RAKEZ Free Zone', 'Khuzam'],
    keyRoutes: ['Sheikh Mohammed Bin Zayed Road (E311)', 'Emirates Road (E611)'],
    transitTimeFromDubai: 'Approx. 70 - 90 Minutes',
    description:
      'Ras Al Khaimah requires dependable long-range pickup trucks. We deliver commercial machinery, resort supplies, and family furniture from Dubai directly to RAK with prompt arrival times.',
    pickupSpecialties: [
      'Resort, hotel and hospitality supply logistics',
      'Industrial materials transit for RAKEZ & Al Ghail',
      'Villa furniture relocation across Al Hamra and Khuzam',
    ],
    popularServices: [
      '3 Ton Pickup Dubai to Ras Al Khaimah',
      'RAKEZ Commercial Deliveries',
      'RAK Residential Moving',
    ],
  },
  {
    slug: 'fujairah',
    name: 'Fujairah',
    arabicName: 'الفجيرة',
    tagline: 'Coast-to-Coast Trans-UAE Pickup Deliveries',
    keyHubs: ['Fujairah Port & Freezone', 'Al Faseel', 'Mirbah', 'Dibba Al Fujairah', 'Qidfa'],
    keyRoutes: ['Dubai - Fujairah Freeway (E84)', 'Maliha Road (E102)'],
    transitTimeFromDubai: 'Approx. 75 - 95 Minutes',
    description:
      'Transiting the Hajar Mountains via the modern E84 highway, our well-maintained 1 to 3 ton pickups provide reliable cross-country connection between the Arabian Gulf and the Gulf of Oman.',
    pickupSpecialties: [
      'Maritime & port supply delivery up to 3 tons',
      'Cross-country commercial merchandise transit',
      'Residential relocations between Dubai and the East Coast',
    ],
    popularServices: [
      'Dubai to Fujairah Pickup Transport',
      'Fujairah Freezone Cargo Dispatch',
      'East Coast Furniture & Shifting',
    ],
  },
];
