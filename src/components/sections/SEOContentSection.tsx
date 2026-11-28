import React from 'react';
import { Truck, ShieldCheck, MapPin, CheckCircle2, MessageSquare, Boxes, Home } from 'lucide-react';
import { getWhatsAppAction } from '@/lib/contact';

export const SEOContentSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-brand-gray-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Section Header */}
        <div className="text-center sm:text-left border-b border-brand-gray-light pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-brand-blue/10 text-brand-blue border border-brand-blue/20">
            <span>Logistics &amp; Transport Information</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand-navy tracking-tight leading-tight">
            3 Ton Pickup Transportation and Goods Delivery in Dubai
          </h2>
          <p className="text-sm sm:text-base text-brand-gray-dark mt-3 leading-relaxed">
            Understanding light cargo transport, vehicle capacities, moving practicalities, and quotation procedures across Dubai and the United Arab Emirates.
          </p>
        </div>

        {/* Informational Subsections Grid */}
        <div className="space-y-10 text-sm sm:text-base text-brand-gray-dark leading-relaxed">
          {/* Subheading 1: Pickup Truck Transportation for Residential and Business Needs */}
          <div className="p-6 sm:p-8 rounded-2xl bg-brand-gray-light/70 border border-brand-gray-border">
            <h3 className="text-lg sm:text-xl font-extrabold text-brand-navy mb-3 flex items-center gap-2.5">
              <Truck className="w-5 h-5 text-brand-orange shrink-0" />
              Pickup Truck Transportation for Residential and Business Needs
            </h3>
            <p className="mb-3">
              Light pickup transportation serves an essential role in Dubai’s active economy. Unlike heavy articulated trucks that face urban entry restrictions and parking limitations, 1-ton, 2-ton, and 3-ton pickups provide agile access to residential communities, apartment towers, commercial office parks, and tight warehouse bays.
            </p>
            <p>
              Whether an individual needs to transport a newly purchased sofa from a showroom or a contractor requires site materials delivered to an active project, dedicated pickup trucks deliver practical, direct transit without freight consolidation delays.
            </p>
          </div>

          {/* Subheading 2: 1 Ton, 2 Ton and 3 Ton Pickup Options */}
          <div className="p-6 sm:p-8 rounded-2xl bg-brand-gray-light/70 border border-brand-gray-border">
            <h3 className="text-lg sm:text-xl font-extrabold text-brand-navy mb-3 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-brand-blue shrink-0" />
              1 Ton, 2 Ton and 3 Ton Pickup Options
            </h3>
            <p className="mb-4">
              Selecting the appropriate vehicle capacity ensures cargo safety, cost efficiency, and legal road compliance. Noman Pickup &amp; Delivery operates three distinct payload tiers:
            </p>
            <ul className="space-y-2.5 pl-2 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>
                  <strong>1 Ton Pickup:</strong> Designed for compact loads up to 1,000 kg. Ideal for single furniture pieces, carton boxes, small retail inventory, and urgent same-day drop-offs.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>
                  <strong>2 Ton Pickup:</strong> The versatile mid-tier option with a payload capacity up to 2,000 kg. Recommended for 1-bedroom flat shifting, trade show exhibition setups, and regular wholesale supplies.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>
                  <strong>3 Ton Pickup (Maximum Advertised Capacity):</strong> Our largest vehicle tier, engineered for heavy cargo, bulk pallets, full villa and large apartment shifting up to strictly 3,000 kg.
                </span>
              </li>
            </ul>
          </div>

          {/* Subheading 3: Goods Transportation and Local Deliveries */}
          <div className="p-6 sm:p-8 rounded-2xl bg-brand-gray-light/70 border border-brand-gray-border">
            <h3 className="text-lg sm:text-xl font-extrabold text-brand-navy mb-3 flex items-center gap-2.5">
              <Boxes className="w-5 h-5 text-brand-orange shrink-0" />
              Goods Transportation and Local Deliveries
            </h3>
            <p className="mb-3">
              Commercial goods transportation in Dubai requires punctual scheduling and careful handling. Trading companies, retail outlets, and e-commerce businesses frequently require point-to-point transit between central warehouses (such as Al Quoz, Ras Al Khor, and JAFZA) and city retail outlets.
            </p>
            <p>
              Dedicated pickup delivery guarantees that items remain solely in your designated vehicle, minimizing handling stages and reducing transit time significantly.
            </p>
          </div>

          {/* Subheading 4: Moving and Shifting Services */}
          <div className="p-6 sm:p-8 rounded-2xl bg-brand-gray-light/70 border border-brand-gray-border">
            <h3 className="text-lg sm:text-xl font-extrabold text-brand-navy mb-3 flex items-center gap-2.5">
              <Home className="w-5 h-5 text-brand-blue shrink-0" />
              Moving and Shifting Services
            </h3>
            <p className="mb-3">
              Moving home or office can be challenging without proper vehicle support. Our pickup shifting service provides the cargo space needed to transport beds, wardrobes, dining sets, kitchen appliances, and office desks safely.
            </p>
            <p>
              By arranging transport directly with experienced drivers, customers benefit from practical vehicle arrangements tailored to building loading bays and designated moving hours.
            </p>
          </div>

          {/* Subheading 5: Pickup Transportation Across UAE Emirates */}
          <div className="p-6 sm:p-8 rounded-2xl bg-brand-gray-light/70 border border-brand-gray-border">
            <h3 className="text-lg sm:text-xl font-extrabold text-brand-navy mb-3 flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-brand-orange shrink-0" />
              Pickup Transportation Across UAE Emirates
            </h3>
            <p className="mb-3">
              In addition to Dubai local transport, inter-emirate transit connects key commercial and residential corridors throughout the UAE. Highway routes such as Sheikh Zayed Road (E11), Sheikh Mohammed Bin Zayed Road (E311), and Emirates Road (E611) connect Dubai with Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah.
            </p>
            <p>
              Inter-emirate transport availability is subject to schedule confirmation, allowing drivers to coordinate optimal departure times and minimize highway congestion delays.
            </p>
          </div>

          {/* Subheading 6: How to Request a Pickup Transportation Quote */}
          <div className="p-6 sm:p-8 rounded-2xl bg-brand-navy text-white">
            <h3 className="text-lg sm:text-xl font-extrabold text-white mb-3 flex items-center gap-2.5">
              <MessageSquare className="w-5 h-5 text-brand-orange shrink-0" />
              How to Request a Pickup Transportation Quote
            </h3>
            <p className="text-white/80 mb-4">
              Requesting a quote from Noman Pickup &amp; Delivery is straightforward. When you reach out via WhatsApp (+971 54 547 1075) or phone call, having the following information ready helps us confirm pricing promptly:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-white/90 mb-6">
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                1. Exact pickup location and destination.
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                2. Approximate cargo type, size and quantity.
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                3. Preferred pickup capacity (1T, 2T, or 3T).
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                4. Desired date and pickup timeframe.
              </div>
            </div>
            <a
              href={getWhatsAppAction('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm shadow-brand-orange transition-transform active:scale-[0.98]"
            >
              <span>Request Instant Quote on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
