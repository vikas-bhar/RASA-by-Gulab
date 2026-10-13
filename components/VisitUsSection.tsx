"use client";

import React from "react";
import { RESTAURANT_INFO, RESTAURANT_HOURS } from "@/data/restaurant-info";
import { MapPin, Clock, Phone, Navigation, Car, ShieldCheck } from "lucide-react";

export function VisitUsSection() {
  return (
    <section id="visit" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Address, Hours, Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#A84A57]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Visit Us in Jammu</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2B2220]">
                A Sanctuary Awaits
              </h2>

              <p className="text-sm sm:text-base text-[#5C4C48] leading-relaxed">
                Step into our dining space in Channi Himmat, Jammu. Parking, outdoor seating, and warm hospitality [confirm with owner].
              </p>
            </div>

            {/* Information Cards */}
            <div className="space-y-4">
              {/* Address Card */}
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#E8DFD8] flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#FAF7F2] text-[#A84A57] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-sm text-[#2B2220]">
                    Address & Landmark
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5C4C48] leading-relaxed">
                    {RESTAURANT_INFO.address.street}, {RESTAURANT_INFO.address.locality}, {RESTAURANT_INFO.address.city}, {RESTAURANT_INFO.address.state} — {RESTAURANT_INFO.address.postalCode}
                  </p>
                  <p className="text-xs text-[#8C7A75]">
                    {RESTAURANT_INFO.address.landmark}
                  </p>
                </div>
              </div>

              {/* Operating Hours Card using unified RESTAURANT_HOURS */}
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#E8DFD8] flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#FAF7F2] text-[#A84A57] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-sm text-[#2B2220]">
                    Hours of Operation
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5C4C48] font-mono">
                    {RESTAURANT_HOURS.days}: <strong className="text-[#2B2220]">{RESTAURANT_HOURS.display}</strong>
                  </p>
                  <p className="text-xs text-[#8C7A75] font-mono">
                    Open daily [timing to be confirmed with owner]
                  </p>
                </div>
              </div>

              {/* Direct Phone & Placeholder */}
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#E8DFD8] flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#FAF7F2] text-[#A84A57] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1 flex-1">
                  <h4 className="font-serif font-bold text-sm text-[#2B2220]">
                    Table Enquiries & Takeaway
                  </h4>
                  <p className="text-sm font-semibold text-[#2B2220] font-mono">
                    {RESTAURANT_INFO.phone}
                  </p>
                  <p className="text-xs text-[#8C7A75]">
                    [Phone number placeholder, confirm with owner]
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2B2220] hover:bg-black text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>

              <a
                href={`https://wa.me/?text=${encodeURIComponent("Hi Rasa by Gulab! I would like to inquire about visiting your restaurant in Jammu.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F5EFEB] border border-[#D5C7BF] text-[#2B2220] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#A84A57]" />
                <span>Contact via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Google Map & Highlights */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full h-[380px] sm:h-[440px] lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#E8DFD8] shadow-sm bg-[#EBDDD4]">
              {/* Real Google Map Embed for Channi Himmat, Jammu */}
              <iframe
                title="Google Map location of Rasa by Gulab in Jammu"
                src="https://maps.google.com/maps?q=32.7058,74.8732&hl=en&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full grayscale-[15%] contrast-[105%]"
              />

              {/* Map Floating Card Badge with unified hours */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs p-3.5 rounded-xl border border-[#E8DFD8] shadow-md max-w-xs pointer-events-none">
                <div className="flex items-center gap-2 text-xs font-bold text-[#2B2220]">
                  <span className="w-2 h-2 rounded-full bg-[#A84A57]" />
                  Rasa by Gulab
                </div>
                <p className="text-[11px] text-[#6C5B56] mt-0.5 font-mono">
                  Channi Himmat, Jammu · {RESTAURANT_HOURS.display}
                </p>
              </div>
            </div>

            {/* Amenities badge bar below map marked [confirm with owner] */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs text-[#5C4C48]">
              <div className="p-2.5 rounded-xl bg-white border border-[#E8DFD8]">
                <Car className="w-4 h-4 mx-auto mb-1 text-[#A84A57]" />
                <span className="font-mono text-[11px]">[Valet: confirm]</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#E8DFD8]">
                <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-[#A84A57]" />
                <span className="font-mono text-[11px]">[Hygiene: confirm]</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#E8DFD8]">
                <Clock className="w-4 h-4 mx-auto mb-1 text-[#A84A57]" />
                <span className="font-mono text-[11px]">[Dining: confirm]</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#E8DFD8]">
                <Navigation className="w-4 h-4 mx-auto mb-1 text-[#A84A57]" />
                <span className="font-mono text-[11px]">[Landmark: confirm]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
