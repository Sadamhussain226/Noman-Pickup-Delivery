import { NavItem, FooterSection } from '@/types/navigation';
import { BUSINESS_CONFIG } from './business';

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Capacities', href: '/#capacities' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  {
    label: 'Service Areas',
    href: '/#service-areas',
    children: [
      { label: 'Dubai (HQ)', href: '/service-areas/dubai' },
      { label: 'Abu Dhabi', href: '/service-areas/abu-dhabi' },
      { label: 'Sharjah', href: '/service-areas/sharjah' },
      { label: 'Ajman', href: '/service-areas/ajman' },
      { label: 'Umm Al Quwain', href: '/service-areas/umm-al-quwain' },
      { label: 'Ras Al Khaimah', href: '/service-areas/ras-al-khaimah' },
      { label: 'Fujairah', href: '/service-areas/fujairah' },
    ],
  },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
];

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: 'Transportation Services',
    items: [
      { label: '1 Ton Pickup Transport', href: '/#capacities' },
      { label: '2 Ton Pickup Transport', href: '/#capacities' },
      { label: '3 Ton Pickup Transport', href: '/#capacities' },
      { label: 'Goods Transportation', href: '/#services' },
      { label: 'Moving & Shifting', href: '/#services' },
      { label: 'Commercial Deliveries', href: '/#services' },
    ],
  },
  {
    title: 'Service Areas (All 7 Emirates)',
    items: [
      { label: 'Dubai (Main Hub)', href: '/service-areas/dubai' },
      { label: 'Abu Dhabi', href: '/service-areas/abu-dhabi' },
      { label: 'Sharjah', href: '/service-areas/sharjah' },
      { label: 'Ajman', href: '/service-areas/ajman' },
      { label: 'Umm Al Quwain', href: '/service-areas/umm-al-quwain' },
      { label: 'Ras Al Khaimah', href: '/service-areas/ras-al-khaimah' },
      { label: 'Fujairah', href: '/service-areas/fujairah' },
    ],
  },
  {
    title: 'Direct Contact',
    items: [
      { label: `Call: ${BUSINESS_CONFIG.phoneFormatted}`, href: `tel:${BUSINESS_CONFIG.phone}` },
      { label: `WhatsApp: ${BUSINESS_CONFIG.phoneFormatted}`, href: `https://wa.me/${BUSINESS_CONFIG.whatsappClean}`, isExternal: true },
      { label: `Email: ${BUSINESS_CONFIG.email}`, href: `mailto:${BUSINESS_CONFIG.email}` },
      { label: 'Coverage: All 7 Emirates', href: '/#service-areas' },
      { label: 'Max Capacity: 3 Tons (3,000 kg)', href: '/#capacities' },
    ],
  },
];
