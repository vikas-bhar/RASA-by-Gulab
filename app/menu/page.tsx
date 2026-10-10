"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MENU_ITEMS,
  MENU_CATEGORIES,
  MenuItem,
  getItemGalleryImages,
} from "@/data/menu-data";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { CartProvider, useCart } from "@/context/cart-context";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { OrderCartDrawer } from "@/components/OrderCartDrawer";
import { ReservationModal } from "@/components/ReservationModal";
import { MenuPdfModal } from "@/components/MenuPdfModal";
import { OwnerChecklistModal } from "@/components/OwnerChecklistModal";
import {
  Search,
  Plus,
  Minus,
  MessageCircle,
  Download,
  Flame,
  Clock,
  Sparkles,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Check,
  Share2,
  SlidersHorizontal,
} from "lucide-react";

function DetailedMenuContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [dietaryFilter, setDietaryFilter] = useState<string>("all");
  const [onlySignatures, setOnlySignatures] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  // State for active image preview on individual cards (mapping of itemId -> active image index)
  const [cardActiveImages, setCardActiveImages] = useState<Record<string, number>>({});

  // State for the full-screen Multi-Image Modal
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [modalImageIndex, setModalImageIndex] = useState<number>(0);
  const [modalQuantity, setModalQuantity] = useState<number>(1);
  const [copiedLink, setCopiedLink] = useState(false);

  // General App Modals
  const [reservationOpen, setReservationOpen] = useState(false);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [ownerGuideOpen, setOwnerGuideOpen] = useState(false);

  const { addItem, quickWhatsAppOrderItem } = useCart();

  // Filter and sort items
  const filteredItems = useMemo(() => {
    let result = MENU_ITEMS.filter((item) => {
      // Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // Dietary filter
      if (dietaryFilter !== "all" && item.dietary !== dietaryFilter) {
        return false;
      }
      // Signatures only filter
      if (onlySignatures && !item.isSignature) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesTags = item.tags?.some((t) => t.toLowerCase().includes(query));
        const matchesPairing = item.pairingNote?.toLowerCase().includes(query);
        return matchesName || matchesDesc || matchesTags || matchesPairing;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, dietaryFilter, onlySignatures, searchQuery, sortBy]);

  const openDishModal = (dish: MenuItem, initialIndex: number = 0) => {
    setSelectedDish(dish);
    setModalImageIndex(initialIndex);
    setModalQuantity(1);
  };

  const closeDishModal = () => {
    setSelectedDish(null);
    setCopiedLink(false);
  };

  const handleShareDish = (dish: MenuItem) => {
    const text = `Check out ${dish.name} (₹${dish.price}) at Rasa by Gulab Jammu: ${dish.description}`;
    if (navigator.share) {
      navigator.share({ title: dish.name, text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleModalWhatsAppOrder = (dish: MenuItem) => {
    const text = encodeURIComponent(
      `Hi Rasa by Gulab! 👋 I would like to order ${modalQuantity}x "${dish.name}" (₹${dish.price * modalQuantity}). Could you please confirm preparation time?`
    );
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2220] flex flex-col selection:bg-[#E8B4B8] selection:text-[#2B2220]">
      {/* Navigation */}
      <Navbar
        onOpenReservation={() => setReservationOpen(true)}
        onOpenOwnerGuide={() => setOwnerGuideOpen(true)}
      />

      <main className="flex-1 pt-24 pb-20">
        {/* Breadcrumb & Header Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8C7A75] mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[#C84B31] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <span>/</span>
            <span className="text-[#C84B31]">Detailed Menu & Multi-Photo Gallery</span>
          </div>

          <div className="bg-gradient-to-br from-white via-[#FFF8F3] to-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8DFD8] shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C84B31]/10 text-[#C84B31] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Culinary Catalogue · Multi-Angle Photography</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-[#2B2220] leading-tight">
                  Detailed Menu & Photo Gallery
                </h1>
                <p className="text-sm sm:text-base text-[#5C4C48] leading-relaxed">
                  Browse our complete assortment of Jammu heritage delicacies, sizzling clay oven platters, slow-cooked dal makhani, and Gulab confectioneries with multiple high-definition photos, spice ratings, portions, and chef recommendations.
                </p>
              </div>

              {/* Quick Actions in Header */}
              <div className="flex flex-wrap lg:flex-col items-stretch gap-3 shrink-0">
                <button
                  onClick={() => setPdfModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F5EFEB] border border-[#D5C7BF] text-[#2B2220] font-semibold text-xs sm:text-sm shadow-2xs transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C84B31]" />
                  <span>Download PDF Menu</span>
                </button>
                <a
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                    "Hi Rasa by Gulab! I'm browsing the detailed menu and would like to ask a question."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 space-y-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#C84B31] text-white shadow-xs font-semibold"
                    : "bg-white text-[#5C4C48] border border-[#E8DFD8] hover:bg-[#F5EFEB]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search, Dietary Chips & Sorting Bar */}
          <div className="bg-white p-4 rounded-2xl border border-[#E8DFD8] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C7A75]" />
              <input
                type="text"
                placeholder="Search dish, kaladi, rajma, tandoori, kulfi, ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD8] text-sm text-[#2B2220] placeholder-[#8C7A75] focus:outline-hidden focus:border-[#C84B31]"
              />
            </div>

            {/* Dietary & Signature Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setDietaryFilter("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  dietaryFilter === "all"
                    ? "bg-[#2B2220] text-white font-semibold"
                    : "bg-[#FAF7F2] text-[#5C4C48] hover:bg-[#EBDDD4]"
                }`}
              >
                All Dietary
              </button>
              <button
                onClick={() => setDietaryFilter("veg")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  dietaryFilter === "veg"
                    ? "bg-[#2E7D32] text-white font-semibold"
                    : "bg-[#FAF7F2] text-[#2E7D32] hover:bg-[#E8F5E9]"
                }`}
              >
                🌱 Pure Veg
              </button>
              <button
                onClick={() => setDietaryFilter("eggless")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  dietaryFilter === "eggless"
                    ? "bg-[#DF6B2C] text-white font-semibold"
                    : "bg-[#FAF7F2] text-[#DF6B2C] hover:bg-[#FFF3E0]"
                }`}
              >
                🍰 100% Eggless
              </button>
              <button
                onClick={() => setOnlySignatures(!onlySignatures)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors flex items-center gap-1 ${
                  onlySignatures
                    ? "bg-[#C84B31] text-white font-semibold"
                    : "bg-[#FAF7F2] text-[#C84B31] hover:bg-[#FBE9E7]"
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>Chef&apos;s Specials</span>
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-[#8C7A75]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort dishes"
                className="bg-[#FAF7F2] border border-[#E8DFD8] text-xs font-semibold text-[#2B2220] rounded-xl px-3 py-2 focus:outline-hidden focus:border-[#C84B31] cursor-pointer"
              >
                <option value="featured">Sort: Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#6C5B56] px-1">
            <span>
              Showing <strong className="text-[#2B2220]">{filteredItems.length}</strong> items with multiple photo angles
            </span>
            <span className="text-[#8C7A75]">
              Tap any thumbnail or photo to enlarge multi-angle gallery
            </span>
          </div>
        </div>

        {/* Detailed Menu Grid with Multi-Image Support */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#E8DFD8] p-8 max-w-xl mx-auto">
              <p className="font-serif text-xl font-bold text-[#2B2220] mb-2">No matching items found</p>
              <p className="text-xs text-[#6C5B56] mb-6">
                Try searching for other items like &quot;Kalhadi&quot;, &quot;Rajma&quot;, &quot;Paneer&quot;, &quot;Dosa&quot;, or reset your filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setDietaryFilter("all");
                  setOnlySignatures(false);
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#C84B31] rounded-xl cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const gallery = getItemGalleryImages(item);
                const activeImgIndex = cardActiveImages[item.id] || 0;
                const activeImageSrc = gallery[activeImgIndex] || item.image;

                return (
                  <div
                    key={item.id}
                    className="group bg-white rounded-2xl border border-[#E8DFD8] hover:border-[#D5C7BF] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden"
                  >
                    {/* Multi-Image Display Box */}
                    <div className="relative aspect-4/3 bg-[#EBDDD4] overflow-hidden">
                      <Image
                        src={activeImageSrc}
                        alt={item.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-500 cursor-pointer"
                        onClick={() => openDishModal(item, activeImgIndex)}
                        referrerPolicy="no-referrer"
                      />

                      {/* Photo Badge overlay */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full border border-white inline-block bg-[#34A853]" title="100% Vegetarian" />
                        {item.isSignature && (
                          <span className="px-2 py-0.5 rounded-full bg-[#C84B31] text-white text-[10px] font-bold tracking-wider uppercase shadow-xs">
                            Signature
                          </span>
                        )}
                      </div>

                      {/* Enlarge / Full Gallery Button */}
                      <button
                        onClick={() => openDishModal(item, activeImgIndex)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-xs transition-colors cursor-pointer"
                        title="Open Multi-Photo Gallery"
                        aria-label={`View full gallery for ${item.name}`}
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Mini Thumbnail Gallery Strip (Multiple Images switcher right on card) */}
                      {gallery.length > 1 && (
                        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between bg-black/55 backdrop-blur-md rounded-xl p-1.5 border border-white/20">
                          <span className="text-[10px] text-white/90 font-medium pl-1 flex items-center gap-1">
                            <span>Photo {activeImgIndex + 1}/{gallery.length}</span>
                          </span>

                          <div className="flex items-center gap-1.5">
                            {gallery.map((thumb, idx) => (
                              <button
                                key={idx}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardActiveImages((prev) => ({ ...prev, [item.id]: idx }));
                                }}
                                className={`relative w-7 h-7 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                                  activeImgIndex === idx
                                    ? "border-[#DF6B2C] scale-105 shadow-xs"
                                    : "border-white/40 opacity-70 hover:opacity-100"
                                }`}
                                aria-label={`View photo ${idx + 1} of ${item.name}`}
                              >
                                <Image
                                  src={thumb}
                                  alt={`Thumb ${idx + 1}`}
                                  fill
                                  sizes="28px"
                                  className="object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        {/* Title & Price Header */}
                        <div className="flex items-start justify-between gap-2">
                          <h3
                            onClick={() => openDishModal(item, activeImgIndex)}
                            className="font-serif font-bold text-lg text-[#2B2220] group-hover:text-[#C84B31] transition-colors leading-snug cursor-pointer"
                          >
                            {item.name}
                          </h3>
                          <div className="text-right shrink-0">
                            <span className="font-sans font-black text-lg text-[#2B2220]">
                              ₹{item.price}
                            </span>
                            {item.unit && (
                              <span className="block text-[10px] text-[#8C7A75]">
                                {item.unit}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Portion & Spice Level Badges */}
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {item.portion && (
                            <span className="text-[10px] bg-[#FAF7F2] text-[#6C5B56] px-2 py-0.5 rounded-md border border-[#E8DFD8]">
                              {item.portion}
                            </span>
                          )}

                          {item.spiceLevel && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#C84B31] bg-[#FBE9E7] px-2 py-0.5 rounded-md font-medium">
                              <Flame className="w-3 h-3" />
                              <span className="capitalize">{item.spiceLevel}</span>
                            </span>
                          )}

                          {item.timing && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#6C5B56] bg-[#FAF7F2] px-2 py-0.5 rounded-md">
                              <Clock className="w-3 h-3" />
                              <span>{item.timing}</span>
                            </span>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-xs text-[#5C4C48] leading-relaxed line-clamp-3">
                          {item.description}
                        </p>

                        {/* Pairing Note */}
                        {item.pairingNote && (
                          <p className="text-[11px] text-[#8C7A75] italic bg-[#FAF7F2] p-2 rounded-lg border-l-2 border-[#C84B31]">
                            💡 {item.pairingNote}
                          </p>
                        )}
                      </div>

                      {/* Card Action Buttons */}
                      <div className="pt-3 border-t border-[#E8DFD8] flex items-center justify-between gap-2">
                        <button
                          onClick={() => openDishModal(item, activeImgIndex)}
                          className="text-xs font-semibold text-[#8C7A75] hover:text-[#2B2220] transition-colors cursor-pointer"
                        >
                          View {gallery.length} Photos →
                        </button>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => quickWhatsAppOrderItem(item)}
                            className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#25D366] text-[#2B2220] hover:text-white border border-[#E8DFD8] transition-colors cursor-pointer"
                            title="Order via WhatsApp"
                            aria-label={`Order ${item.name} via WhatsApp`}
                          >
                            <MessageCircle className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => addItem(item)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C84B31] hover:bg-[#A63820] text-white text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Interactive Full-Screen Multi-Image Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={closeDishModal}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E8DFD8] flex flex-col md:flex-row overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeDishModal}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-[#2B2220] shadow-md border border-[#E8DFD8] transition-all cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: Multi-Image Carousel / Gallery */}
            <div className="md:w-1/2 bg-[#2B2220] flex flex-col justify-between p-4 sm:p-6 min-h-[350px] relative">
              {(() => {
                const gallery = getItemGalleryImages(selectedDish);
                const currentImg = gallery[modalImageIndex] || selectedDish.image;

                return (
                  <div className="flex-1 flex flex-col justify-between gap-4">
                    {/* Main Active Photo */}
                    <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-black/40 shadow-inner">
                      <Image
                        src={currentImg}
                        alt={`${selectedDish.name} angle ${modalImageIndex + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover"
                        priority
                        referrerPolicy="no-referrer"
                      />

                      {/* Carousel Arrow buttons if multiple images */}
                      {gallery.length > 1 && (
                        <>
                          <button
                            onClick={() =>
                              setModalImageIndex((prev) => (prev > 0 ? prev - 1 : gallery.length - 1))
                            }
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-xs transition-colors cursor-pointer"
                            aria-label="Previous photo"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() =>
                              setModalImageIndex((prev) => (prev < gallery.length - 1 ? prev + 1 : 0))
                            }
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-xs transition-colors cursor-pointer"
                            aria-label="Next photo"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Gallery Thumbnails Strip */}
                    {gallery.length > 1 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-white/70">
                          <span>Multi-Angle Gallery ({gallery.length} photos)</span>
                          <span>Photo {modalImageIndex + 1} of {gallery.length}</span>
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-1">
                          {gallery.map((img, idx) => (
                            <button
                              key={idx}
                              onClick={() => setModalImageIndex(idx)}
                              className={`relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                                modalImageIndex === idx
                                  ? "border-[#DF6B2C] scale-102 shadow-md"
                                  : "border-white/30 opacity-60 hover:opacity-100"
                              }`}
                            >
                              <Image
                                src={img}
                                alt={`Thumbnail ${idx + 1}`}
                                fill
                                sizes="64px"
                                className="object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* Right: Culinary Story, Details & Ordering */}
            <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]" title="Vegetarian" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C84B31]">
                      100% Shuddh Shakahari · Gulab Since 1912
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-black text-[#2B2220]">
                    {selectedDish.name}
                  </h2>
                  <div className="flex items-baseline gap-2">
                    <span className="font-sans font-black text-2xl text-[#2B2220]">
                      ₹{selectedDish.price}
                    </span>
                    {selectedDish.unit && (
                      <span className="text-xs text-[#8C7A75]">({selectedDish.unit})</span>
                    )}
                  </div>
                </div>

                {/* Attributes pill row */}
                <div className="flex flex-wrap items-center gap-2">
                  {selectedDish.portion && (
                    <span className="text-xs bg-[#FAF7F2] text-[#2B2220] px-2.5 py-1 rounded-lg border border-[#E8DFD8] font-medium">
                      Portion: {selectedDish.portion}
                    </span>
                  )}
                  {selectedDish.spiceLevel && (
                    <span className="text-xs bg-[#FBE9E7] text-[#C84B31] px-2.5 py-1 rounded-lg font-medium capitalize flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" />
                      Spice: {selectedDish.spiceLevel}
                    </span>
                  )}
                  {selectedDish.timing && (
                    <span className="text-xs bg-[#FAF7F2] text-[#6C5B56] px-2.5 py-1 rounded-lg border border-[#E8DFD8]">
                      {selectedDish.timing}
                    </span>
                  )}
                </div>

                {/* Full Description */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C7A75]">
                    About this delicacy
                  </h4>
                  <p className="text-sm text-[#5C4C48] leading-relaxed">
                    {selectedDish.description}
                  </p>
                </div>

                {/* Chef's Pairing & Heritage notes */}
                {selectedDish.pairingNote && (
                  <div className="bg-[#FAF7F2] p-3.5 rounded-xl border border-[#E8DFD8] space-y-1">
                    <span className="text-xs font-bold text-[#C84B31] block">
                      👨‍🍳 Chef&apos;s Pairing Recommendation:
                    </span>
                    <p className="text-xs text-[#6C5B56]">
                      {selectedDish.pairingNote}
                    </p>
                  </div>
                )}

                {/* Tags */}
                {selectedDish.tags && selectedDish.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {selectedDish.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold bg-[#FAF7F2] text-[#5C4C48] px-2 py-0.5 rounded-md border border-[#E8DFD8]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Actions: Quantity + WhatsApp + Bag */}
              <div className="space-y-3 pt-4 border-t border-[#E8DFD8]">
                {/* Quantity row */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#5C4C48]">Select Quantity:</span>
                  <div className="flex items-center gap-3 bg-[#FAF7F2] px-3 py-1.5 rounded-xl border border-[#E8DFD8]">
                    <button
                      onClick={() => setModalQuantity((q) => Math.max(1, q - 1))}
                      className="p-1 text-[#2B2220] hover:text-[#C84B31] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-sm text-[#2B2220] min-w-[20px] text-center">
                      {modalQuantity}
                    </span>
                    <button
                      onClick={() => setModalQuantity((q) => q + 1)}
                      className="p-1 text-[#2B2220] hover:text-[#C84B31] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Primary Button Bar */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      for (let i = 0; i < modalQuantity; i++) {
                        addItem(selectedDish);
                      }
                      closeDishModal();
                    }}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#2B2220] hover:bg-[#1A1413] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Bag (₹{selectedDish.price * modalQuantity})</span>
                  </button>

                  <button
                    onClick={() => handleModalWhatsAppOrder(selectedDish)}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                    <span>WhatsApp Order</span>
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => handleShareDish(selectedDish)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#8C7A75] hover:text-[#2B2220] cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{copiedLink ? "Details Copied!" : "Share this dish"}</span>
                  </button>

                  <span className="text-[11px] text-[#8C7A75]">
                    Freshly Prepared · Pure Desi Ghee
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer onOpenOwnerGuide={() => setOwnerGuideOpen(true)} />

      {/* Mobile Sticky Bar & Drawers */}
      <MobileStickyBar />
      <OrderCartDrawer />
      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
      <MenuPdfModal
        isOpen={pdfModalOpen}
        onClose={() => setPdfModalOpen(false)}
      />
      <OwnerChecklistModal
        isOpen={ownerGuideOpen}
        onClose={() => setOwnerGuideOpen(false)}
      />
    </div>
  );
}

export default function DetailedMenuPage() {
  return (
    <CartProvider>
      <DetailedMenuContent />
    </CartProvider>
  );
}
