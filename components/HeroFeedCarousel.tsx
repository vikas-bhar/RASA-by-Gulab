"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  HERO_FEED_ITEMS,
  PromoOffer,
  FoodBlog,
} from "@/data/offers-and-blogs";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Clock,
  MessageCircle,
  Copy,
  Check,
  X,
  Calendar,
  Flame,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

export function HeroFeedCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<PromoOffer | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<FoodBlog | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const items = HERO_FEED_ITEMS;
  const activeItem = items[currentIndex] || items[0];
  const totalSlides = items.length;

  // Auto-play progress and slide transition timer
  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;

    const intervalTime = 4500; // 4.5 seconds per slide
    const stepTime = 50;
    const progressIncrement = (stepTime / intervalTime) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((idx) => (idx + 1) % totalSlides);
          return 0;
        }
        return prev + progressIncrement;
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, [isPaused, totalSlides, currentIndex]);

  const handleNext = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const handlePrev = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const isOffer = activeItem?.type === "offer";
  const offerItem = isOffer ? (activeItem as PromoOffer) : null;
  const blogItem = !isOffer ? (activeItem as FoodBlog) : null;

  return (
    <div
      className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden shadow-xl border border-[#E8DFD8] bg-white flex flex-col"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top Header Bar without unverified filter tabs */}
      <div className="bg-[#2B2220] text-white px-3.5 py-2.5 flex items-center justify-between border-b border-[#3D322F]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#FFBF00]" />
          <span className="text-xs font-semibold tracking-wide text-[#E8DFD8]">
            Concept Features & Highlights
          </span>
          <span className="text-[10px] font-mono text-[#D5C7BF] bg-white/10 px-2 py-0.5 rounded-md">
            [Sample items]
          </span>
        </div>

        {/* Play / Pause toggle status */}
        <div className="flex items-center gap-1.5 shrink-0 pl-2">
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            title={isPaused ? "Resume slideshow" : "Pause slideshow"}
            className="p-1 rounded-md text-[#D5C7BF] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 text-[#FFBF00]" />
            ) : (
              <Pause className="w-3.5 h-3.5" />
            )}
          </button>
          <span className="text-[10px] text-[#A89D98] font-mono tracking-tight">
            {currentIndex + 1}/{totalSlides}
          </span>
        </div>
      </div>

      {/* Slide Progress Bar */}
      <div className="w-full bg-[#E8DFD8] h-1 overflow-hidden">
        <div
          className="bg-[#C84B31] h-full transition-all duration-75 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main Visual Display */}
      <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full bg-[#FAF7F2] overflow-hidden group">
        {activeItem && (
          <Image
            key={activeItem.id}
            src={activeItem.image}
            alt={activeItem.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Vignette gradient overlay for readable badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-auto">
          {isOffer && offerItem && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C84B31] text-white text-[11px] font-bold shadow-md tracking-wide uppercase">
              <Flame className="w-3.5 h-3.5 text-yellow-300" />
              <span>{offerItem.highlightBadge}</span>
            </div>
          )}
          {!isOffer && blogItem && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2B2220]/90 backdrop-blur-md text-[#E8B4B8] border border-[#E8B4B8]/40 text-[11px] font-bold shadow-md tracking-wide uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{blogItem.category}</span>
            </div>
          )}

          {/* Sample label */}
          <span className="text-[10px] bg-black/60 backdrop-blur-xs text-white px-2 py-0.5 rounded-md font-mono">
            [Sample preview]
          </span>
        </div>

        {/* Floating title on image */}
        <div className="absolute bottom-3 left-3 right-3 text-white pointer-events-none">
          <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug drop-shadow-md">
            {activeItem?.title}
          </h3>
          <p className="text-xs text-white/90 line-clamp-1 drop-shadow-sm mt-0.5">
            {activeItem?.subtitle}
          </p>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Card Content & Action Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 bg-white">
        {/* Detail preview row */}
        {isOffer && offerItem && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#7A6964]">
              <span className="flex items-center gap-1 text-[#2B2220] font-medium">
                <Clock className="w-3.5 h-3.5 text-[#C84B31]" />
                {offerItem.validity}
              </span>
              {offerItem.promoCode && (
                <button
                  type="button"
                  onClick={() => copyToClipboard(offerItem.promoCode!)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#D5C7BF] font-mono text-[11px] font-bold text-[#C84B31] hover:bg-[#F5EFEB] transition-colors cursor-pointer"
                  title="Click to copy promo code"
                >
                  {copiedCode === offerItem.promoCode ? (
                    <>
                      <Check className="w-3 h-3 text-[#25D366]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{offerItem.promoCode}</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <p className="text-xs text-[#5C4C48] line-clamp-2 leading-relaxed">
              {offerItem.description}
            </p>

            {/* Offer CTA Buttons */}
            <div className="pt-1 flex items-center gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  offerItem.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white stroke-none" />
                <span>{offerItem.ctaText}</span>
              </a>

              <button
                type="button"
                onClick={() => setSelectedOffer(offerItem)}
                className="px-3 py-2 rounded-xl border border-[#D5C7BF] hover:bg-[#FAF7F2] text-[#2B2220] text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Details</span>
                <ArrowRight className="w-3 h-3 text-[#C84B31]" />
              </button>
            </div>
          </div>
        )}

        {!isOffer && blogItem && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#7A6964]">
              <span className="flex items-center gap-1 text-[#2B2220] font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#C84B31]" />
                {blogItem.publishedDate} · {blogItem.author}
              </span>
              <span className="text-[11px] text-[#C5A059] font-semibold">
                Food Story
              </span>
            </div>

            <p className="text-xs text-[#5C4C48] line-clamp-2 leading-relaxed">
              {blogItem.summary}
            </p>

            <div className="pt-1 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedBlog(blogItem)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C84B31] hover:text-[#A63820] transition-colors cursor-pointer"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <span className="text-[11px] text-[#8C7A75]">
                {blogItem.readTime}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Offer Details Modal */}
      {selectedOffer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#E8DFD8]">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={selectedOffer.image}
                alt={selectedOffer.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedOffer(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="px-2 py-0.5 rounded-full bg-[#C84B31] text-[10px] font-bold uppercase tracking-wider">
                  {selectedOffer.highlightBadge}
                </span>
                <h3 className="font-serif text-lg font-bold mt-1 leading-tight">
                  {selectedOffer.title}
                </h3>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs text-[#5C4C48] leading-relaxed">
                {selectedOffer.description}
              </p>

              {selectedOffer.promoCode && (
                <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFD8] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#8C7A75] block">
                      Sample Promo Code:
                    </span>
                    <span className="font-mono font-bold text-sm text-[#C84B31]">
                      {selectedOffer.promoCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(selectedOffer.promoCode!)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#D5C7BF] text-xs font-semibold text-[#2B2220] hover:bg-[#F5EFEB] transition-colors cursor-pointer"
                  >
                    {copiedCode === selectedOffer.promoCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2B2220] mb-1.5">
                  Offer Terms & Notes:
                </h4>
                <ul className="text-xs text-[#7A6964] space-y-1 list-disc list-inside">
                  {selectedOffer.terms.map((term, i) => (
                    <li key={i}>{term}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    selectedOffer.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white font-semibold text-sm transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                  <span>Inquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedOffer(null)}
                  className="py-3 px-4 rounded-xl border border-[#D5C7BF] text-[#2B2220] text-sm font-semibold hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blog Details Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E8DFD8]">
            <div className="relative aspect-[16/9] w-full sticky top-0">
              <Image
                src={selectedBlog.image}
                alt={selectedBlog.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedBlog(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="px-2 py-0.5 rounded-full bg-[#C5A059] text-[10px] font-bold uppercase tracking-wider text-black">
                  {selectedBlog.category}
                </span>
                <h3 className="font-serif text-xl font-bold mt-1 leading-tight">
                  {selectedBlog.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#7A6964] pb-3 border-b border-[#E8DFD8]">
                <span>By {selectedBlog.author} · {selectedBlog.publishedDate}</span>
                <span className="flex items-center gap-1 font-medium text-[#2B2220]">
                  <Clock className="w-3.5 h-3.5 text-[#C84B31]" />
                  {selectedBlog.readTime}
                </span>
              </div>

              <p className="text-sm font-medium text-[#2B2220] leading-relaxed italic bg-[#FAF7F2] p-3.5 rounded-xl border border-[#E8DFD8]">
                &ldquo;{selectedBlog.summary}&rdquo;
              </p>

              <div className="space-y-3 text-sm text-[#5C4C48] leading-relaxed">
                {selectedBlog.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {selectedBlog.tags && (
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {selectedBlog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#E8DFD8] text-xs text-[#7A6964] font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-[#E8DFD8] flex items-center justify-between">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Hi Rasa by Gulab! I just read your story about "${selectedBlog.title}" and would love to taste this specialty!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20BE5A] text-white font-semibold text-xs transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                  <span>Taste This Specialty</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedBlog(null)}
                  className="py-2.5 px-4 rounded-xl border border-[#D5C7BF] text-[#2B2220] text-xs font-semibold hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Close Story
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
