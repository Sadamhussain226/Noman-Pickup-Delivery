# NOMAN PICKUP & DELIVERY — Official Website

> **Premium, High-Conversion Frontend Website for UAE Transportation**  
> **Headquarters:** Dubai, United Arab Emirates  
> **Capacity Limit:** Strictly up to 3 Tons (3,000 KG)  
> **Developer:** Sadam Hussain ([WhatsApp](https://wa.me/923419996269))

---

## 1. Business & Contact Overview

- **Business Name:** NOMAN PICKUP & DELIVERY
- **Primary Phone:** `+971 54 547 1075` (`tel:+971545471075`)
- **WhatsApp:** `+971 54 547 1075` ([wa.me/971545471075](https://wa.me/971545471075))
- **Email:** `nomaankhan795@gmail.com`
- **Location:** Dubai, United Arab Emirates (Centrally dispatched across all 7 UAE Emirates)
- **Maximum Payload:** **3 Tons (3,000 KG)** strictly enforced.

### Services Covered:
1. 1 Ton Pickup Transportation (Up to 1,000 kg)
2. 2 Ton Pickup Transportation (Up to 2,000 kg)
3. 3 Ton Pickup Transportation (Up to 3,000 kg - Maximum Fleet Limit)
4. Pickup & Drop Service
5. Goods Transportation
6. Moving & Shifting (Residential & Office)
7. Business Deliveries (B2B & Scheduled)
8. General Cargo Transportation
9. Residential and Commercial Transportation

---

## 2. Official Brand Colors

| Token | Hex Code | Role |
| :--- | :--- | :--- |
| **Primary Navy** | `#072340` | Main backgrounds, hero section, headers, footer, primary typography |
| **Accent Orange** | `#F89000` | Primary action buttons, badges, highlights, developer attribution |
| **Bright Blue** | `#1878E8` | Secondary action links, icons, phone call buttons |
| **Pure White** | `#FFFFFF` | Clean section surfaces, contrast typography on navy |
| **Slate Gray** | `#849099` | Secondary text, borders, metadata tags |

---

## 3. Technology Stack

- **Framework:** Next.js 15+ (App Router)
- **Library:** React 19
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS (Utility tokens & custom CSS variables)
- **Icons:** `lucide-react`
- **SEO & Schema:** Native dynamic metadata + `LocalBusiness` / `MovingCompany` Schema.org JSON-LD

---

## 4. Getting Started & Development

### Installation:
```bash
npm install
```

### Run Local Development Server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build:
```bash
npm run build
```
Generates 100% pre-rendered static HTML and minimal client-side JavaScript for optimal mobile speed and SEO.

---

## 5. Asset Replacement Guide

All media assets are cleanly isolated in the `public/` folder so you can swap out placeholders without modifying any component source code:

- **Logo:** Replace `public/images/logo/logo.svg` or `logo-white.svg` with the official logo file.
- **Hero Pickup Truck:** Add or replace `public/images/hero/hero-pickup-truck.webp` with high-resolution photography.
- **Capacity Cards:** Replace images in `public/images/capacity/` (`1-ton-pickup.webp`, `2-ton-pickup.webp`, `3-ton-pickup.webp`).
- **Social Share:** Replace `public/images/og/og-noman-pickup.jpg` with a branded 1200x630px social banner.

---

## 6. Central Configuration Files

To change business phone numbers, email, or content, edit the files in `src/config/`:
- `src/config/business.ts` — Central phone, email, WhatsApp, and operating hours.
- `src/config/capacities.ts` — 1T, 2T, and 3T payload specs and dimensions.
- `src/config/services.ts` — The 9 core transportation services.
- `src/config/service-areas.ts` — Profiles, highway routes, and transit times for all 7 Emirates.
- `src/config/faqs.ts` — FAQ questions and answers.
- `src/config/whatsapp-templates.ts` — Prefilled WhatsApp message text.

---

## 7. Developer Attribution

- **Developed by:** Sadam Hussain
- **WhatsApp:** [https://wa.me/923419996269](https://wa.me/923419996269)
- **Copyright:** &copy; 2026 Noman Pickup & Delivery. All rights reserved.
