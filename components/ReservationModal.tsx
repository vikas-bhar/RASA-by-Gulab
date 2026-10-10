"use client";

import React, { useState } from "react";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { X, Calendar, Clock, Users, Sparkles, MessageCircle, Check } from "lucide-react";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [time, setTime] = useState("18:30");
  const [guests, setGuests] = useState("2");
  const [seating, setSeating] = useState("Indoor AC Salon");
  const [occasion, setOccasion] = useState("Casual Dining");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const message =
      `🌹 *Table Reservation Request — Rasa by Gulab, Jammu* 🌹\n\n` +
      `*Guest Name:* ${name.trim() || "Guest"}\n` +
      `*Contact:* ${phone.trim() || "Not provided"}\n` +
      `*Date:* ${date}\n` +
      `*Time:* ${time}\n` +
      `*Guests:* ${guests} Person(s)\n` +
      `*Preferred Seating:* ${seating}\n` +
      `*Occasion:* ${occasion}\n` +
      (notes.trim() ? `*Special Requests:* ${notes.trim()}\n\n` : "\n") +
      `_Please confirm availability for our table._`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#FAF7F2] rounded-2xl border border-[#E8DFD8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E8DFD8] bg-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C84B31]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Channi Himmat, Jammu · Since 1912</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2B2220]">
              Reserve Your Table
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5EFEB] text-[#5C4C48] transition-colors cursor-pointer"
            aria-label="Close reservation modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#2B2220]">
                Request Sent via WhatsApp!
              </h4>
              <p className="text-sm text-[#5C4C48] max-w-sm mx-auto">
                Our reservation concierge at Rasa by Gulab will review your party size ({guests} guests) and confirm your table shortly.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#2B2220] text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Date */}
                <div>
                  <label className="block text-xs font-semibold text-[#2B2220] mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] focus:outline-hidden focus:border-[#A84A57]"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs font-semibold text-[#2B2220] mb-1">
                    Time Slot
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] focus:outline-hidden focus:border-[#A84A57]"
                  >
                    <option value="11:00">11:00 AM (Morning Brew)</option>
                    <option value="12:30">12:30 PM (Lunch & Bakes)</option>
                    <option value="14:00">02:00 PM (Afternoon Tea)</option>
                    <option value="16:00">04:00 PM (High Tea)</option>
                    <option value="18:30">06:30 PM (Early Dinner)</option>
                    <option value="20:00">08:00 PM (Dinner Hour)</option>
                    <option value="21:30">09:30 PM (Late Dessert)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Number of Guests */}
                <div>
                  <label className="block text-xs font-semibold text-[#2B2220] mb-1">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] focus:outline-hidden focus:border-[#A84A57]"
                  >
                    <option value="1">1 Person (Quiet Solitude)</option>
                    <option value="2">2 Persons (Table for Two)</option>
                    <option value="3">3 Persons</option>
                    <option value="4">4 Persons</option>
                    <option value="5">5 Persons</option>
                    <option value="6">6 Persons (Family / Friends)</option>
                    <option value="8+">8+ Persons (Party / Group)</option>
                  </select>
                </div>

                {/* Seating preference */}
                <div>
                  <label className="block text-xs font-semibold text-[#2B2220] mb-1">
                    Seating Area
                  </label>
                  <select
                    value={seating}
                    onChange={(e) => setSeating(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] focus:outline-hidden focus:border-[#A84A57]"
                  >
                    <option value="Indoor AC Salon">Indoor AC Salon & Banquette</option>
                    <option value="Sunlit Courtyard">Outdoor Sunlit Courtyard</option>
                    <option value="Window Nook">Window Street Nook</option>
                    <option value="Celebration Corner">Celebration Table</option>
                  </select>
                </div>
              </div>

              {/* Occasion */}
              <div>
                <label className="block text-xs font-semibold text-[#2B2220] mb-1">
                  Occasion
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] focus:outline-hidden focus:border-[#A84A57]"
                >
                  <option value="Casual Dining">Casual Dining / Coffee Catchup</option>
                  <option value="Birthday Celebration">Birthday Celebration</option>
                  <option value="Anniversary">Anniversary Celebration</option>
                  <option value="Work / Meeting">Work Catchup / Meeting</option>
                  <option value="Date Night">Romantic Date Night</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Guest Name */}
                <div>
                  <label className="block text-xs font-semibold text-[#2B2220] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] placeholder-[#8C7A75] focus:outline-hidden focus:border-[#A84A57]"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-[#2B2220] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] placeholder-[#8C7A75] focus:outline-hidden focus:border-[#A84A57]"
                  />
                </div>
              </div>

              {/* Special notes */}
              <div>
                <label className="block text-xs font-semibold text-[#2B2220] mb-1">
                  Special Notes or Cake Pre-Order
                </label>
                <textarea
                  rows={2}
                  placeholder="Any dietary preferences, high-chair needed, or celebration message on dessert..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] placeholder-[#8C7A75] focus:outline-hidden focus:border-[#A84A57]"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                  <span>Send Booking Request via WhatsApp</span>
                </button>
                <p className="text-[11px] text-[#8C7A75] text-center mt-2">
                  No advance deposit required. We confirm your table immediately.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
