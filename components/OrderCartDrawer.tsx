"use client";

import React from "react";
import Image from "next/image";
import { useCart } from "@/context/cart-context";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, ArrowRight } from "lucide-react";

export function OrderCartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    clearCart,
    totalPrice,
    totalItems,
    orderType,
    setOrderType,
    customerName,
    setCustomerName,
    tableOrAddress,
    setTableOrAddress,
    specialNotes,
    setSpecialNotes,
    sendWhatsAppOrder,
  } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-[#E8DFD8]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-white border-b border-[#E8DFD8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#C84B31]/15 flex items-center justify-center text-[#C84B31]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#2B2220]">
                Your Order Bag
              </h3>
              <p className="text-xs text-[#8C7A75]">
                {totalItems} {totalItems === 1 ? "item" : "items"} selected
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full hover:bg-[#F5EFEB] text-[#5C4C48] transition-colors cursor-pointer"
            aria-label="Close cart drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#EBDDD4] flex items-center justify-center mx-auto text-[#8C7A75]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-serif text-base text-[#2B2220]">Your bag is currently empty</p>
              <p className="text-xs text-[#6C5B56] max-w-xs mx-auto">
                Explore our Kalhadi Kulcha, Rajma Chawal, Deluxe Thalis, and Gulab Sweets to build your order.
              </p>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {items.map((ci) => (
                  <div
                    key={ci.item.id}
                    className="p-3 bg-white rounded-xl border border-[#E8DFD8] flex items-center gap-3"
                  >
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#EBDDD4]">
                      <Image
                        src={ci.item.image}
                        alt={ci.item.name}
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-sm text-[#2B2220] truncate">
                        {ci.item.name}
                      </h4>
                      <p className="text-xs text-[#6C5B56] tabular-nums">
                        ₹{ci.item.price} each
                      </p>
                      <p className="text-xs font-semibold text-[#A84A57] tabular-nums mt-0.5">
                        Total: ₹{ci.item.price * ci.quantity}
                      </p>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-[#FAF7F2] rounded-lg border border-[#E8DFD8]">
                        <button
                          onClick={() => updateQuantity(ci.item.id, -1)}
                          className="p-1 hover:text-[#A84A57] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-xs font-bold text-[#2B2220] tabular-nums">
                          {ci.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(ci.item.id, 1)}
                          className="p-1 hover:text-[#A84A57] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(ci.item.id)}
                        className="p-1.5 text-[#A89D98] hover:text-[#C46270] transition-colors cursor-pointer"
                        title="Remove item"
                        aria-label={`Remove ${ci.item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Options */}
              <div className="p-4 bg-white rounded-xl border border-[#E8DFD8] space-y-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2B2220]">
                  Fulfillment Type
                </span>

                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#FAF7F2] rounded-xl border border-[#E8DFD8]">
                  <button
                    onClick={() => setOrderType("dine-in")}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      orderType === "dine-in"
                        ? "bg-[#2B2220] text-white"
                        : "text-[#5C4C48] hover:text-[#2B2220]"
                    }`}
                  >
                    Dine-In
                  </button>
                  <button
                    onClick={() => setOrderType("takeaway")}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      orderType === "takeaway"
                        ? "bg-[#2B2220] text-white"
                        : "text-[#5C4C48] hover:text-[#2B2220]"
                    }`}
                  >
                    Takeaway
                  </button>
                  <button
                    onClick={() => setOrderType("delivery")}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      orderType === "delivery"
                        ? "bg-[#2B2220] text-white"
                        : "text-[#5C4C48] hover:text-[#2B2220]"
                    }`}
                  >
                    Delivery
                  </button>
                </div>

                <div className="space-y-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5C4C48] mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E8DFD8] text-xs text-[#2B2220] focus:outline-hidden focus:border-[#A84A57]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#5C4C48] mb-1">
                      {orderType === "dine-in"
                        ? "Table Number (if seated)"
                        : orderType === "takeaway"
                        ? "Pickup Time / Note"
                        : "Delivery Address in Jammu"}
                    </label>
                    <input
                      type="text"
                      placeholder={
                        orderType === "dine-in"
                          ? "e.g. Table 4 or Courtyard"
                          : orderType === "takeaway"
                          ? "e.g. In 20 minutes"
                          : "e.g. Sector 2, Channi Himmat, Jammu"
                      }
                      value={tableOrAddress}
                      onChange={(e) => setTableOrAddress(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E8DFD8] text-xs text-[#2B2220] focus:outline-hidden focus:border-[#A84A57]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#5C4C48] mb-1">
                      Special Requests / Notes
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Less sugar, extra hot, candles..."
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E8DFD8] text-xs text-[#2B2220] focus:outline-hidden focus:border-[#A84A57]"
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout Actions */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 bg-white border-t border-[#E8DFD8] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6C5B56]">Estimated Total</span>
              <span className="font-bold text-xl text-[#2B2220] tabular-nums">
                ₹{totalPrice}
              </span>
            </div>

            <button
              onClick={sendWhatsAppOrder}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white stroke-none" />
              <span>Send Order to WhatsApp</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <div className="flex items-center justify-between pt-1">
              <button
                onClick={clearCart}
                className="text-xs text-[#8C7A75] hover:text-[#C46270] underline cursor-pointer"
              >
                Clear Bag
              </button>
              <span className="text-[11px] text-[#8C7A75]">
                Pay via UPI or Cash upon confirmation
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
