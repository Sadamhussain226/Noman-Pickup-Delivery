import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Clock, Truck, ShieldCheck, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { SERVICE_AREAS } from '@/config/service-areas';
import { CAPACITY_TIERS } from '@/config/capacities';
import { CapacityCard } from '@/components/ui/CapacityCard';
import { getTelLink, getWhatsAppAction } from '@/lib/contact';
import { SITE_CONFIG } from '@/config/site';

interface PageProps {
  params: Promise<{
    area: string;
  }>;
}

export async function generateStaticParams() {
  return SERVICE_AREAS.map((area) => ({
    area: area.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const area = SERVICE_AREAS.find((a) => a.slug === resolvedParams.area);

  if (!area) {
    return {
      title: 'Service Area Not Found | Noman Pickup & Delivery',
    };
  }

  const isDubai = area.slug === 'dubai';
  const title = isDubai
    ? `3 Ton Pickup Dubai | 1, 2 & 3 Ton Pickup Transportation Services`
    : `${area.name} Pickup Truck Transportation (1, 2, 3 Ton) | Noman Pickup`;

  const description = isDubai
    ? `Noman Pickup & Delivery provides professional 1 Ton, 2 Ton, and 3 Ton pickup truck transportation, goods delivery, and shifting services in Dubai, UAE. Call or WhatsApp +971545471075.`
    : `Pickup transportation services in ${area.name}, UAE. Reliable 1 Ton, 2 Ton, and 3 Ton pickup delivery for residential and commercial cargo up to 3,000 kg. Subject to schedule confirmation.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_CONFIG.url}/service-areas/${area.slug}`,
    },
    alternates: {
      canonical: `${SITE_CONFIG.url}/service-areas/${area.slug}`,
    },
  };
}

export default async function ServiceAreaPage({ params }: PageProps) {
  const resolvedParams = await params;
  const area = SERVICE_AREAS.find((a) => a.slug === resolvedParams.area);

  if (!area) {
    notFound();
  }

  const isDubai = area.slug === 'dubai';
  const whatsappUrl = getWhatsAppAction('areaEnquiry', area.name);

  return (
    <div className="bg-white">
      {/* Area Hero Section */}
      <section className="bg-brand-navy text-white pt-10 pb-16 sm:pt-16 sm:pb-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-white/60 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-orange transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/#service-areas" className="hover:text-brand-orange transition-colors">
              Service Areas
            </Link>
            <span>/</span>
            <span className="text-brand-orange font-bold">{area.name}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-brand-orange/15 text-brand-orange border border-brand-orange/30">
              <MapPin className="w-3.5 h-3.5 text-brand-orange" />
              <span>{isDubai ? 'Primary Fleet Hub' : 'UAE Service Location'} • {area.name}</span>
            </div>

            {/* Location Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
              {isDubai
                ? '3 Ton Pickup Transportation & Goods Delivery in Dubai'
                : `Pickup Transportation & Goods Delivery in ${area.name}`}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/80 leading-relaxed mb-8">
              {area.description}
            </p>

            {/* Direct Contact CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm shadow-brand-orange transition-transform active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Enquire for {area.name} on WhatsApp</span>
              </a>

              <a
                href={getTelLink()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-extrabold text-sm shadow-brand-blue transition-transform active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Directly</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Transit Window & Route Highlights */}
      <section className="py-12 sm:py-16 bg-brand-gray-light border-b border-brand-gray-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-brand-gray-border shadow-sm">
              <div className="flex items-center gap-2 text-brand-orange font-bold text-xs uppercase tracking-wider mb-2">
                <Clock className="w-4 h-4" />
                <span>{isDubai ? 'Dispatch Status' : 'Transit Window'}</span>
              </div>
              <h3 className="text-lg font-extrabold text-brand-navy mb-2">
                {area.transitTimeFromDubai}
              </h3>
              <p className="text-xs text-brand-gray-dark leading-relaxed">
                {isDubai
                  ? 'Central fleet coordination provides prompt dispatch across Dubai districts.'
                  : 'Transit schedules between Dubai and other emirates are confirmed directly based on vehicle availability.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-brand-gray-border shadow-sm">
              <div className="flex items-center gap-2 text-brand-blue font-bold text-xs uppercase tracking-wider mb-2">
                <Truck className="w-4 h-4" />
                <span>Highway Access</span>
              </div>
              <h3 className="text-lg font-extrabold text-brand-navy mb-2">Connected Routes</h3>
              <p className="text-xs text-brand-gray-dark leading-relaxed">
                {area.keyRoutes.join(' • ')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-brand-gray-border shadow-sm">
              <div className="flex items-center gap-2 text-brand-orange font-bold text-xs uppercase tracking-wider mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Fleet Capacity</span>
              </div>
              <h3 className="text-lg font-extrabold text-brand-navy mb-2">Max 3 Tons (3,000 KG)</h3>
              <p className="text-xs text-brand-gray-dark leading-relaxed">
                Dedicated 1-ton, 2-ton, and 3-ton pickup transportation without oversized freight delays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Districts & Real Services in this Emirate */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                Operational Scope
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-brand-navy mt-1 mb-4">
                Service Hubs &amp; Coverage in {area.name}
              </h2>
              <p className="text-sm text-brand-gray-dark mb-6 leading-relaxed">
                {isDubai
                  ? 'Our primary operations cover all residential communities, business districts, and industrial zones across Dubai:'
                  : `Transportation between Dubai and destinations in ${area.name} is available for residential and commercial cargo:`}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {area.keyHubs.map((hub, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-navy bg-brand-gray-light p-3 rounded-xl border border-brand-gray-border">
                    <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                    <span>{hub}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-brand-navy text-white border border-white/10 shadow-xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-brand-orange">
                <Truck className="w-5 h-5" />
                Transportation Needs in {area.name}
              </h3>
              <ul className="space-y-3 text-sm text-white/80 mb-6">
                {area.pickupSpecialties.map((spec, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm shadow-brand-orange transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Check Availability for {area.name}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 1-Ton, 2-Ton and 3-Ton Service Cards */}
      <section className="py-16 sm:py-24 bg-brand-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              Capacity Options
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy mt-1">
              Pickup Capacities for {area.name} Deliveries
            </h2>
            <p className="text-sm text-brand-gray-dark mt-2">
              Choose the right truck size for your load (maximum payload is strictly 3 tons).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {CAPACITY_TIERS.map((tier) => (
              <CapacityCard key={tier.id} tier={tier} />
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links to Other Emirates */}
      <section className="py-12 bg-white border-t border-brand-gray-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-gray mb-4">
            Service Areas Across the UAE
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {SERVICE_AREAS.map((other) => (
              <Link
                key={other.slug}
                href={`/service-areas/${other.slug}`}
                className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all ${
                  other.slug === area.slug
                    ? 'bg-brand-navy text-white border-brand-navy shadow-sm'
                    : 'bg-white text-brand-navy border-brand-gray-border hover:border-brand-orange hover:text-brand-orange'
                }`}
              >
                {other.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
