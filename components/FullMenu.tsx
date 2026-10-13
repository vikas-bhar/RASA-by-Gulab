"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/menu-data";
import { RESTAURANT_HOURS } from "@/data/restaurant-info";
import { useCart } from "@/context/cart-context";
import { Search, Plus, Download, MessageCircle, Clock, ChevronDown, Sparkles, ArrowRight } from "lucide-react";

interface FullMenuProps {
  onOpenPdfModal: () => void;
}

export function FullMenu({ onOpenPdfModal }: FullMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [dietaryFilter, setDietaryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState<number>(10);
  const { addItem, quickWhatsAppOrderItem } = useCart();

  const handleCategorySelect = (catId: string) => {
    setSelectedCategory(catId);
    setVisibleCount(10);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setVisibleCount(10);
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // Dietary match
      if (dietaryFilter !== "all" && item.dietary !== dietaryFilter) {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        return matchesName || matchesDesc;
      }
      return true;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  const displayedItems = useMemo(() => {
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount]);

  return (
    <section id="menu" className="py-16 sm:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header & Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#E8DFD8]">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C84B31] font-mono">
              [Shuddh Shakahari: confirm with owner] · [Since 1912: confirm with owner]
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2B2220]">
              The Menu Highlights
            </h2>
            <p className="text-sm text-[#5C4C48] max-w-xl">
              From morning breakfast to all-day chaats, tandoori curries, Jammu specialties, and Gulab heritage sweets.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C84B31] hover:bg-[#A63820] text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>Dedicated Detailed Menu Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={onOpenPdfModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F5EFEB] border border-[#D5C7BF] text-[#2B2220] font-semibold text-xs sm:text-sm shadow-2xs hover:shadow-xs transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#C84B31]" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Filter Toolbar: Categories */}
        <div className="space-y-4 mb-8">
          {/* Category Tabs (Horizontal scroll on mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#C84B31] text-white shadow-xs font-semibold"
                    : "bg-white text-[#5C4C48] border border-[#E8DFD8] hover:bg-[#F5EFEB]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Secondary Controls: Search & Dietary Preferences */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C7A75]" />
              <input
                type="text"
                placeholder="Search Kalhadi Kulcha, Rajma, Thali, Sweets, Dosa..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#E8DFD8] text-sm text-[#2B2220] placeholder-[#8C7A75] focus:outline-hidden focus:border-[#C84B31]"
              />
            </div>

            {/* Timing notice */}
            <div className="flex items-center gap-2 text-xs text-[#6C5B56] bg-white px-3 py-2 rounded-xl border border-[#E8DFD8] font-mono">
              <Clock className="w-3.5 h-3.5 text-[#C84B31]" />
              <span>Hours: {RESTAURANT_HOURS.display}</span>
            </div>
          </div>
        </div>

        {/* Item List / Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E8DFD8] p-8">
            <p className="font-serif text-lg text-[#2B2220] mb-2">No matching items found</p>
            <p className="text-xs text-[#6C5B56]">
              Try searching for &quot;Kalhadi&quot;, &quot;Rajma&quot;, &quot;Thali&quot;, &quot;Parantha&quot;, or &quot;Sweets&quot;.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setDietaryFilter("all");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#C84B31] rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {displayedItems.map((item) => (
                <div
                  key={item.id}
                  className="group flex gap-3.5 p-3.5 rounded-xl bg-white border border-[#E8DFD8] hover:border-[#D5C7BF] hover:shadow-xs transition-all duration-200"
                >
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden shrink-0 bg-[#EBDDD4]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 80px, 96px"
                      className="object-cover group-hover:scale-104 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-1 left-1">
                      <span className="w-2.5 h-2.5 rounded-full border border-white inline-block bg-[#34A853]" title="Vegetarian" />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-1.5">
                        <h4 className="font-serif font-bold text-sm sm:text-base text-[#2B2220] group-hover:text-[#C84B31] transition-colors leading-snug truncate">
                          {item.name}
                        </h4>
                        <span className="font-sans font-bold text-sm text-[#2B2220] tabular-nums whitespace-nowrap shrink-0">
                          ₹{item.price}
                        </span>
                      </div>

                      <p className="text-xs text-[#6C5B56] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>

                      {item.timing && (
                        <p className="text-[10px] text-[#8C7A75]">
                          {item.timing}
                        </p>
                      )}
                    </div>

                    {/* Add to order / WhatsApp actions */}
                    <div className="pt-2 flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => quickWhatsAppOrderItem(item)}
                        className="text-xs text-[#6C5B56] hover:text-[#25D366] p-1.5 cursor-pointer"
                        title="Quick Order on WhatsApp"
                        aria-label={`Order ${item.name} via WhatsApp`}
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => addItem(item)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#FAF7F2] hover:bg-[#C84B31] hover:text-white border border-[#E8DFD8] text-xs font-semibold text-[#2B2220] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls: Show More (+10) Button */}
            <div className="mt-10 flex flex-col items-center gap-4">
              {visibleCount < filteredItems.length ? (
                <div className="flex flex-col items-center gap-2.5 w-full max-w-sm text-center">
                  <button
                    onClick={() => setVisibleCount((prev) => prev + 10)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C84B31] hover:bg-[#A63820] text-white font-semibold text-sm shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer active:scale-98"
                  >
                    <span>Show More Items (+10)</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-[#8C7A75]">
                    Showing {displayedItems.length} of {filteredItems.length} dishes
                  </p>
                </div>
              ) : (
                <div className="text-center py-2 text-xs text-[#8C7A75]">
                  Showing all {filteredItems.length} dishes in this category
                </div>
              )}

              {/* Highlighting the Separate Detailed Menu Page */}
              <div className="w-full mt-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#F5EFEB] via-[#FFF9F5] to-[#F5EFEB] border border-[#E8DFD8] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#C84B31]" />
                    <h4 className="font-serif font-bold text-base text-[#2B2220]">
                      Looking for Multiple Photos & Complete Details?
                    </h4>
                  </div>
                  <p className="text-xs text-[#6C5B56] max-w-xl">
                    Visit our separate Detailed Menu page to view high-resolution multi-image galleries, portion descriptions, spice meters, and pairings for every item.
                  </p>
                </div>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B2220] hover:bg-[#1A1413] text-white font-semibold text-xs sm:text-sm transition-colors shrink-0 shadow-xs"
                >
                  <span>Open Detailed Menu Page</span>
                  <ArrowRight className="w-4 h-4 text-[#E8B4B8]" />
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

