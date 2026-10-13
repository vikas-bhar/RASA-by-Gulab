"use client";

import React from "react";
import { RESTAURANT_INFO, RESTAURANT_HOURS } from "@/data/restaurant-info";
import { MessageCircle, MapPin, Clock, Award } from "lucide-react";
import { HeroFeedCarousel } from "./HeroFeedCarousel";

export function Hero() {
  const whatsappPreFilled = encodeURIComponent(
    "Hi Rasa by Gulab Jammu! 👋 I would like to place an order from your menu (Kalhadi Kulcha / Rajma Chawal / Thali / Sweets / Breakfast)."
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappPreFilled}`;

  return (
    <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-[#FAF7F2]">
      {/* Warm saffron-terracotta background nuance */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C84B31]/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C5A059]/15 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-6 text-center lg:text-left">
            {/* Heritage Kicker */}
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs font-semibold uppercase tracking-widest text-[#C84B31]">
              <Award className="w-4 h-4" />
              <span>by Gulab · [Since 1912: confirm with owner] · Channi Himmat, Jammu</span>
            </div>

            {/* Brand Title */}
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#2B2220] leading-[1.1] text-balance">
                RASA <span className="text-[#C84B31] font-normal">by Gulab</span>
              </h1>
              <p className="text-xs uppercase tracking-widest text-[#8C7A75] font-semibold mt-1">
                Pure Vegetarian Restaurant & Sweets [confirm with owner]
              </p>
            </div>

            {/* One-Line Tagline */}
            <p className="text-base sm:text-lg lg:text-xl text-[#5C4C48] leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              Jammu&apos;s authentic Kalhadi Kulcha, Desi Ghee Rajma Chawal, North Indian Thalis, and Gulab sweets crafted fresh daily.
            </p>

            {/* Two Main Hero Buttons (Order on WhatsApp & Get Directions) */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              {/* Button 1: Order on WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white font-semibold text-sm sm:text-base shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white stroke-none" />
                <span>Order on WhatsApp</span>
              </a>

              {/* Button 2: Get Directions */}
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F5EFEB] text-[#2B2220] border border-[#D5C7BF] font-semibold text-sm sm:text-base shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer"
              >
                <MapPin className="w-5 h-5 text-[#C84B31]" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Timings & Highlights Strip using unified RESTAURANT_HOURS */}
            <div className="pt-4 border-t border-[#E8DFD8] flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-[#7A6964]">
              <div className="flex items-center gap-1.5 font-mono">
                <Clock className="w-3.5 h-3.5 text-[#C84B31]" />
                <span>Hours: {RESTAURANT_HOURS.display}</span>
              </div>
              <span className="hidden sm:inline text-[#D5C7BF]">·</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#34A853]" />
                <span>Daily Dining</span>
              </div>
              <span className="hidden sm:inline text-[#D5C7BF]">·</span>
              <div className="font-mono">
                <span>[Sample pilgrim meal, confirm with owner]</span>
              </div>
            </div>
          </div>

          {/* Right Column: Moving Display for Offers and Blogs */}
          <div className="lg:col-span-5 relative">
            <HeroFeedCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
