"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MENU_ITEMS, TOTAL_MENU_ITEMS_COUNT } from "@/data/menu-data";
import { useCart } from "@/context/cart-context";
import { Plus, MessageCircle, Award, ChevronDown, ChevronUp } from "lucide-react";

export function SignatureHighlights() {
  const { addItem, quickWhatsAppOrderItem } = useCart();
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const signatureItems = MENU_ITEMS.filter((item) => item.isSignature);

  return (
    <section id="highlights" className="py-16 sm:py-20 bg-white border-t border-b border-[#E8DFD8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C84B31] mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Jammu Specialties & Gulab Legends</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2B2220] mb-3 text-balance">
            Signature Highlights
          </h2>
          <p className="text-sm sm:text-base text-[#5C4C48] leading-relaxed">
            The dishes Jammu loves most. From our sizzling Kalhadi Kulchas and aromatic Desi Ghee Rajma Chawal to our royal Deluxe Thalis and traditional heritage sweets [confirm with owner].
          </p>
        </div>

        {/* 8-10 Signature Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {signatureItems.map((item) => {
            const isExpanded = !!expandedCards[item.id];
            const points = item.mainPoints || [item.description];

            return (
              <div
                key={item.id}
                className="group flex flex-col rounded-2xl border border-[#E8DFD8] bg-[#FAF7F2] overflow-hidden hover:border-[#D5C7BF] hover:shadow-md transition-all duration-200"
              >
                {/* Product Photo */}
                <div className="relative aspect-[4/3] w-full bg-[#EBDDD4] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />

                  {/* Pure Veg Tag */}
                  <div className="absolute top-2.5 right-2.5">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide uppercase bg-white/95 backdrop-blur-xs text-[#2E7D32] shadow-2xs border border-[#C8E6C9]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
                      {item.dietary === "vegan" ? "Vegan" : item.dietary === "eggless" ? "Eggless" : "Pure Veg"}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base font-bold text-[#2B2220] group-hover:text-[#C84B31] transition-colors leading-snug">
                        {item.name}
                      </h3>
                      <span className="font-sans font-bold text-base text-[#2B2220] tabular-nums whitespace-nowrap shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    {/* Main Points */}
                    <div className="space-y-1.5 pt-0.5">
                      <ul className="space-y-1">
                        {points.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 text-xs text-[#5C4C48] leading-snug">
                            <span className="text-[#C84B31] text-[10px] shrink-0 mt-0.5 font-bold">✦</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* See more / See less button */}
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C84B31] hover:text-[#A63820] hover:underline transition-colors pt-0.5 cursor-pointer"
                        aria-expanded={isExpanded}
                      >
                        <span>{isExpanded ? "See less" : "See more"}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Expanded description & culinary details */}
                      {isExpanded && (
                        <div className="pt-2 mt-1 border-t border-[#E8DFD8] space-y-2 text-xs text-[#6C5B56]">
                          <p className="leading-relaxed">
                            {item.description}
                          </p>
                          {item.portion && (
                            <p className="text-[11px] text-[#7C6A64]">
                              <span className="font-semibold text-[#2B2220]">Portion:</span> {item.portion}
                            </p>
                          )}
                          {item.pairingNote && (
                            <p className="text-[11px] font-medium text-[#C84B31] bg-[#FAF2EF] p-2 rounded-md border border-[#F0D5CD]">
                              {item.pairingNote}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 border-t border-[#E8DFD8]/80 flex items-center gap-2">
                  <button
                    onClick={() => addItem(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#C84B31] hover:bg-[#A63820] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-2xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    onClick={() => quickWhatsAppOrderItem(item)}
                    className="p-2 rounded-lg bg-[#EAE3DE] hover:bg-[#25D366] text-[#2B2220] hover:text-white transition-colors cursor-pointer"
                    title="Quick Order on WhatsApp"
                    aria-label={`Order ${item.name} via WhatsApp`}
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

        {/* View Full Menu CTA Note */}
        <div className="mt-12 text-center">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C84B31] hover:text-[#A63820] underline underline-offset-4"
          >
            View the complete {TOTAL_MENU_ITEMS_COUNT} item menu across all categories &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
