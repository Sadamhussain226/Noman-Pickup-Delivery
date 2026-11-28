export type WhatsAppTemplateKey =
  | 'general'
  | 'availability'
  | 'pickup1Ton'
  | 'pickup2Ton'
  | 'pickup3Ton'
  | 'movingShifting'
  | 'businessDelivery'
  | 'pickupDrop'
  | 'goodsTransport'
  | 'areaEnquiry';

export const WHATSAPP_TEMPLATES: Record<
  WhatsAppTemplateKey,
  (param?: string) => string
> = {
  // GENERAL ENQUIRY
  general: () =>
    `Hello Noman Pickup & Delivery, I would like to enquire about your pickup transportation services.`,

  // AVAILABILITY ENQUIRY (Exact template requested)
  availability: () =>
    `Hello, I would like to check your pickup availability.\nPickup date:\nPickup location:\nDestination:\nRequired capacity:\nCargo details:`,

  // 1 TON PICKUP
  pickup1Ton: () =>
    `Hello, I need a 1-ton pickup transportation service. Please share availability and charges.`,

  // 2 TON PICKUP
  pickup2Ton: () =>
    `Hello, I need a 2-ton pickup transportation service. Please share availability and charges.`,

  // 3 TON PICKUP
  pickup3Ton: () =>
    `Hello, I need a 3-ton pickup transportation service. Please share availability and charges.`,

  // MOVING & SHIFTING
  movingShifting: () =>
    `Hello, I need moving and shifting transportation assistance. Please contact me regarding availability.`,

  // BUSINESS DELIVERY
  businessDelivery: () =>
    `Hello, I am enquiring about business goods delivery services. Please share the available transportation options.`,

  // PICKUP & DROP
  pickupDrop: () =>
    `Hello, I need a pickup and drop transportation service. Pickup location: [ ] Destination: [ ]. Please share availability and charges.`,

  // GOODS TRANSPORTATION
  goodsTransport: () =>
    `Hello, I have commercial goods that need transportation (up to 3 tons). Please share availability and charges.`,

  // LOCATION ENQUIRY
  areaEnquiry: (emirateName?: string) =>
    `Hello Noman Pickup & Delivery, I would like to enquire about pickup transportation service in ${emirateName || 'Dubai / UAE'}. Please confirm availability and charges.`,
};
