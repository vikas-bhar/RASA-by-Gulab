"use client";

import React from "react";
import { MessageCircle, ExternalLink, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant-info";

export function OrderOnlineSection() {
  const whatsappPreFilled = encodeURIComponent(
    "Hi Rasa by Gulab Jammu! 👋 I would like to place an direct order from your menu."
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappPreFilled}`;

  return (
    <section id="order-online" className="py-16 sm:py-20 bg-white border-t border-b border-[#E8DFD8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C84B31] mb-2">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Delivery & Takeaway</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2B2220] mb-3">
            Order Online
          </h2>
          <p className="text-sm sm:text-base text-[#5C4C48] leading-relaxed">
            Order authentic Jammu specialties, pure vegetarian meals, and heritage sweets directly from us or via your favorite food delivery apps.
          </p>
        </div>

        {/* 3 Ordering Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* Option 1: Direct WhatsApp (Marked "Order direct") */}
          <div className="relative rounded-2xl border-2 border-[#25D366] bg-[#FAF7F2] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs hover:shadow-md transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#25D366] text-white">
                  Order Direct
                </span>
                <span className="text-[11px] font-mono text-[#5C4C48] font-bold">[+91 xxxxxxxxxx]</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#2B2220]">
                Direct WhatsApp Order
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4C48] leading-relaxed">
                Connect directly with our staff for customized meals, fresh sweet gift boxes, takeaway orders, and immediate kitchen confirmation.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E8DFD8]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                <span>Order on WhatsApp</span>
              </a>
              <p className="text-[11px] text-center text-[#8C7A75] font-mono">
                Number: {RESTAURANT_INFO.phone}
              </p>
            </div>
          </div>

          {/* Option 2: Zomato */}
          <div className="relative rounded-2xl border border-[#E8DFD8] bg-[#FAF7F2] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs hover:shadow-md hover:border-[#E23744] transition-all">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E23744]/10 text-[#E23744]">
                Partner Delivery
              </span>
              <h3 className="font-serif text-xl font-bold text-[#2B2220]">
                Order on Zomato
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4C48] leading-relaxed">
                Browse our menu on Zomato with live GPS rider tracking, contact-less delivery, and ongoing app promotions.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E8DFD8]">
              <a
                href="#order-online"
                onClick={(e) => e.preventDefault()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#E23744] hover:bg-[#C92C38] text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
                title="[replace with exact restaurant page URL]"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Order on Zomato</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
              <p className="text-[11px] text-center text-[#8C7A75] font-mono">
                [replace with exact restaurant page URL]
              </p>
            </div>
          </div>

          {/* Option 3: Swiggy */}
          <div className="relative rounded-2xl border border-[#E8DFD8] bg-[#FAF7F2] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs hover:shadow-md hover:border-[#FC8019] transition-all">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FC8019]/10 text-[#FC8019]">
                Partner Delivery
              </span>
              <h3 className="font-serif text-xl font-bold text-[#2B2220]">
                Order on Swiggy
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4C48] leading-relaxed">
                Fast doorstep dispatch from our Channi Himmat kitchen via Swiggy, with multiple digital payment methods.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E8DFD8]">
              <a
                href="#order-online"
                onClick={(e) => e.preventDefault()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FC8019] hover:bg-[#E56F0D] text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
                title="[replace with exact restaurant page URL]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order on Swiggy</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
              <p className="text-[11px] text-center text-[#8C7A75] font-mono">
                [replace with exact restaurant page URL]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
