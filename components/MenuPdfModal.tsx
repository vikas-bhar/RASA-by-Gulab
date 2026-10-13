"use client";

import React from "react";
import Image from "next/image";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/menu-data";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { X, Printer, Award } from "lucide-react";

interface MenuPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuPdfModal({ isOpen, onClose }: MenuPdfModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FFFDF9] rounded-2xl border border-[#E8DFD8] shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
        {/* Modal Toolbar (hidden when printing) */}
        <div className="p-4 bg-[#FAF7F2] border-b border-[#E8DFD8] flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C84B31]" />
            <h3 className="font-serif font-bold text-sm sm:text-base text-[#2B2220]">
              Menu Sheet · RASA by Gulab [Sample Preview]
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#C84B31] text-white hover:bg-[#A63820] text-xs font-semibold cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-[#EBDDD4] text-[#5C4C48] cursor-pointer"
              aria-label="Close menu sheet"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Menu Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 font-sans text-[#2B2220] print:p-0 print:overflow-visible bg-[#FFFDF9]">
          {/* Header */}
          <div className="text-center pb-6 border-b-2 border-[#C84B31]/30 space-y-2">
            <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto bg-white border-2 border-[#C84B31]/30 shadow-xs mb-2">
              <Image
                src="/images/rasa_brand_emblem.jpg"
                alt="RASA by Gulab Since 1912"
                fill
                className="object-cover"
              />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C84B31]/10 text-xs font-bold text-[#C84B31] font-mono">
              <Award className="w-3.5 h-3.5" />
              <span>[Pure Vegetarian: confirm with owner] · [Since 1912: confirm with owner]</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-black tracking-tight text-[#2B2220]">
              RASA <span className="text-[#C84B31] font-normal">by Gulab</span>
            </h1>
            <p className="text-xs uppercase tracking-widest text-[#8C7A75] font-semibold font-mono">
              Channi Himmat, Jammu, J&amp;K · Hours: [hh:mm - hh:mm] [confirm with owner]
            </p>
            <p className="text-xs text-[#6C5B56] font-mono">
              {RESTAURANT_INFO.address.locality}, Jammu · WhatsApp: {RESTAURANT_INFO.phone}
            </p>
          </div>

          {/* Menu Sections by Category */}
          <div className="py-6 space-y-8">
            {MENU_CATEGORIES.filter((c) => c.id !== "all").map((cat) => {
              const categoryItems = MENU_ITEMS.filter((item) => item.category === cat.id);
              if (categoryItems.length === 0) return null;

              return (
                <div key={cat.id} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2B2220]">
                      {cat.label}
                    </h3>
                    <div className="flex-1 h-px bg-[#E8DFD8]" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs">
                    {categoryItems.map((item) => (
                      <div key={item.id} className="space-y-0.5">
                        <div className="flex items-baseline justify-between border-b border-dotted border-[#D5C7BF] pb-0.5">
                          <span className="font-serif font-semibold text-sm text-[#2B2220]">
                            {item.name}
                          </span>
                          <span className="font-sans font-bold text-sm text-[#2B2220] tabular-nums pl-2">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6C5B56] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Note */}
          <div className="pt-6 border-t border-[#E8DFD8] text-center text-xs text-[#8C7A75] space-y-1">
            <p>
              Taxes as applicable. Prepared in hygienic kitchens using pure ingredients and authentic recipes.
            </p>
            <p className="font-serif italic text-[#C84B31]">
              Rasa by Gulab, Channi Himmat, Jammu [Concept Preview].
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
