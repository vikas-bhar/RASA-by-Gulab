"use client";

import React from "react";
import Image from "next/image";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { Award, Heart, Sparkles, History } from "lucide-react";

export function AboutSection() {
  return (
    <section id="story" className="py-16 sm:py-24 bg-white border-b border-[#E8DFD8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Visual Showcase: Heritage & Authentic Platter */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-[#E8DFD8] bg-[#F5EFEB]">
                <Image
                  src="/images/rasa_thali_deluxe_1791574688016.jpg"
                  alt="Royal vegetarian dining at Rasa by Gulab Since 1912 in Jammu"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating aesthetic quote tile */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 max-w-xs bg-[#FAF7F2] p-5 rounded-xl border border-[#E8DFD8] shadow-md hidden sm:block">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#C84B31] mb-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>Gulab Legacy [confirm with owner]</span>
                </div>
                <p className="font-serif italic text-xs text-[#2B2220] leading-snug">
                  &ldquo;Generations of families across North India have celebrated life&apos;s sweetest milestones with Gulab.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C84B31] font-mono">
              <History className="w-3.5 h-3.5" />
              <span>[114-Year Heritage: confirm with owner]</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2B2220] leading-tight text-balance">
              The Soul of &lsquo;Rasa&rsquo; by Gulab
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#5C4C48] leading-relaxed">
              <p>
                Carrying forward the historic culinary heritage of <strong className="text-[#2B2220]">Gulab</strong> [114-year legacy: confirm with owner], founded on pure ingredients, traditional recipes, and genuine hospitality for every guest.
              </p>

              <p>
                With <strong className="text-[#2B2220]">Rasa by Gulab</strong> in Channi Himmat, Jammu, that tradition finds a vibrant home. <strong className="text-[#2B2220]">Rasa (रस)</strong> embodies the aesthetic essence of taste—the joy that awakens when wholesome ingredients meet culinary craft.
              </p>

              <p>
                Here in Jammu, we celebrate regional treasures: slow-seared <strong className="text-[#2B2220]">Kalhadi Kulchas</strong> with tangy pomegranate seeds, rich <strong className="text-[#2B2220]">Rajma Chawal</strong> kissed with golden desi ghee, breakfast paranthas, crisp South Indian dosas, tandoori curries, and Gulab&apos;s timeless sweets.
              </p>
            </div>

            {/* Three Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E8DFD8]">
              <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD8]/60 space-y-1">
                <h4 className="font-serif font-bold text-xs text-[#2B2220] font-mono">[Shuddh Shakahari: confirm with owner]</h4>
                <p className="text-xs text-[#7A6964]">
                  Pure Vegetarian with high hygiene standards.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD8]/60 space-y-1">
                <h4 className="font-serif font-bold text-sm text-[#2B2220]">Authentic Jammu</h4>
                <p className="text-xs text-[#7A6964]">
                  Kalhadi cheese, Kashmiri Rajma, and Dogra flavors.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD8]/60 space-y-1">
                <h4 className="font-serif font-bold text-xs text-[#2B2220] font-mono">Pilgrim Meals [confirm with owner]</h4>
                <p className="text-xs text-[#7A6964]">
                  Wholesome meals for pilgrims and travelers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
