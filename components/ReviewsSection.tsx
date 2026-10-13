"use client";

import React from "react";
import { GOOGLE_REVIEWS, RESTAURANT_INFO } from "@/data/restaurant-info";
import { Star, MessageSquareQuote, ExternalLink } from "lucide-react";

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white border-t border-b border-[#E8DFD8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#A84A57] mb-2">
            <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
            <span>Google Reviews & Trust</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2B2220] mb-3 text-balance">
            Guest Experiences & Feedback
          </h2>
          <p className="text-sm sm:text-base text-[#5C4C48] leading-relaxed">
            Reviews from verified diners on Google Maps. Real reviews will be connected upon official launch.
          </p>

          {/* Aggregate Rating Badge with clear placeholder */}
          <div className="mt-5 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#E8DFD8] text-xs text-[#2B2220]">
            <div className="flex items-center gap-0.5 text-[#C5A059]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="font-bold tabular-nums font-mono">[★ 4.x / 5.0 - Sample rating, confirm with owner]</span>
            <span className="text-[#8C7A75]">·</span>
            <span className="text-[#5C4C48] font-mono">[Sample count, confirm with owner] Google Ratings</span>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {GOOGLE_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-6 sm:p-7 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD8] flex flex-col justify-between space-y-4 hover:border-[#D5C7BF] transition-colors"
            >
              <div className="space-y-3">
                {/* Reviewer Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#E8B4B8]/30 border border-[#D8828F]/40 flex items-center justify-center font-serif font-bold text-sm text-[#A84A57]">
                      {review.avatarLetter}
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-base text-[#2B2220]">
                        {review.author}
                      </h4>
                      <p className="text-xs text-[#8C7A75] flex items-center gap-1.5">
                        <span>{review.title}</span>
                        {review.badge && (
                          <>
                            <span>·</span>
                            <span className="text-[#5C4C48]">{review.badge}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs text-[#8C7A75] font-mono">
                    {review.date}
                  </span>
                </div>

                {/* Stars Placeholder */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-[#C5A059]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-[#8C7A75]">
                    {review.ratingPlaceholder}
                  </span>
                </div>

                {/* Review Text Placeholder */}
                <p className="text-sm text-[#4A3D39] leading-relaxed italic bg-white/70 p-3.5 rounded-xl border border-[#E8DFD8]">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {/* Source marker */}
              <div className="pt-3 border-t border-[#E8DFD8]/80 flex items-center justify-between text-xs text-[#8C7A75]">
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-[#4285F4]" />
                  [Sample review card, replace with real Google review]
                </span>
                <span className="italic text-[11px]">Dine-in</span>
              </div>
            </div>
          ))}
        </div>

        {/* Review us on Google Callout */}
        <div className="mt-12 text-center">
          <a
            href={RESTAURANT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#F5EFEB] border border-[#D5C7BF] text-xs sm:text-sm font-semibold text-[#2B2220] shadow-2xs hover:shadow-xs transition-colors"
          >
            <span>View restaurant listing on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#A84A57]" />
          </a>
        </div>
      </div>
    </section>
  );
}
