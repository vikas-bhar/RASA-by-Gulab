"use client";

import React, { useState } from "react";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { useCart } from "@/context/cart-context";
import { MessageCircle, ShoppingBag, Phone, X } from "lucide-react";

export function MobileStickyBar() {
  const { totalItems, setIsOpen: setCartOpen } = useCart();
  const [expanded, setExpanded] = useState(false);

  const whatsappPreFilled = encodeURIComponent(
    "Hi Rasa by Gulab Jammu! 👋 I would like to place an order / check menu items."
  );
  const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${whatsappPreFilled}`;

  return (
    <aside
      aria-label="Quick order floating action in bottom right corner"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
    >
      {/* Quick Menu Popup if expanded */}
      {expanded && (
        <div className="bg-white rounded-2xl p-3.5 shadow-2xl border border-[#E8DFD8] flex flex-col gap-2 min-w-[220px] animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-[#E8DFD8]">
            <span className="font-serif text-xs font-bold text-[#2B2220]">
              Quick Ordering
            </span>
            <button
              onClick={() => setExpanded(false)}
              className="text-[#8C7A75] hover:text-[#2B2220] p-1 cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setExpanded(false)}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-semibold shadow-xs hover:bg-[#20BE5A] transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-white stroke-none" />
            <span>Chat on WhatsApp</span>
          </a>

          <button
            onClick={() => {
              setExpanded(false);
              setCartOpen(true);
            }}
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#FAF7F2] text-[#2B2220] hover:bg-[#F5EFEB] border border-[#E8DFD8] text-xs font-semibold transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#C84B31]" />
              <span>View Order Bag</span>
            </div>
            {totalItems > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#C84B31] text-white text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          <a
            href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#5C4C48] hover:bg-[#FAF7F2] text-xs font-medium transition-colors"
          >
            <Phone className="w-4 h-4 text-[#C84B31]" />
            <span>Call: {RESTAURANT_INFO.phone}</span>
          </a>
        </div>
      )}

      {/* Main Floating Bottom-Right Corner Action Button */}
      <button
        onClick={() => {
          if (totalItems > 0) {
            setCartOpen(true);
          } else {
            setExpanded(!expanded);
          }
        }}
        style={{ width: "45px", height: "45px" }}
        className="group relative flex items-center justify-center p-0 rounded-full bg-[#25D366] hover:bg-[#20BE5A] text-white shadow-xl hover:shadow-2xl active:scale-95 transition-all duration-200 cursor-pointer border-2 border-white"
        aria-label="Order on WhatsApp in bottom right corner"
        title="Order on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white stroke-none shrink-0" />

        {totalItems > 0 && (
          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#C84B31] text-white text-[10px] font-bold flex items-center justify-center shadow-xs border-2 border-white">
            {totalItems}
          </span>
        )}
      </button>
    </aside>
  );
}
