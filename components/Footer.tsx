"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { Instagram, MessageCircle, MapPin, Phone, Mail, ArrowUp } from "lucide-react";

interface FooterProps {
  onOpenOwnerGuide: () => void;
}

export function Footer({ onOpenOwnerGuide }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#211A18] text-[#D8CFCA] pt-16 pb-16 border-t border-[#3B302C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#3B302C]">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-xs border-2 border-[#C84B31]/40 shrink-0 bg-white">
                <Image
                  src="/images/rasa_brand_emblem.jpg"
                  alt="RASA by Gulab Since 1912 Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-white block">
                  RASA <span className="text-[#DF6B2C] font-normal text-lg">by Gulab</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-[#A89D98]">
                  Since 1912 · Pure Vegetarian
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#A89D98] leading-relaxed max-w-sm">
              Carrying forward Gulab&apos;s 114-year legacy of culinary purity in Jammu. Serving authentic Kalhadi Kulcha, Desi Ghee Rajma Chawal, North Indian meals, and legendary sweets.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/rasabygulab/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2E2422] hover:bg-[#C84B31] text-[#D8CFCA] hover:text-white text-xs font-semibold transition-colors"
                aria-label="Instagram @rasabygulab"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@rasabygulab</span>
              </a>

              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#2E2422] hover:bg-[#25D366] text-[#D8CFCA] hover:text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp Concierge"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#2E2422] hover:bg-[#C5A059] text-[#D8CFCA] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Google Maps Location"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#A89D98]">
              <li>
                <Link href="/menu" className="text-[#DF6B2C] hover:text-white transition-colors font-semibold flex items-center gap-1.5">
                  <span>Detailed Menu (Photo Gallery)</span>
                  <span className="text-[9px] bg-[#DF6B2C] text-white px-1.5 py-0.2 rounded-full">New</span>
                </Link>
              </li>
              <li>
                <Link href="/#highlights" className="hover:text-white transition-colors">
                  Signature Highlights
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="hover:text-white transition-colors">
                  Menu Highlights
                </Link>
              </li>
              <li>
                <Link href="/#story" className="hover:text-white transition-colors">
                  The Story of &lsquo;Rasa&rsquo;
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="hover:text-white transition-colors">
                  Instagram Feed
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-white transition-colors">
                  Google Guest Reviews
                </Link>
              </li>
              <li>
                <Link href="/#visit" className="hover:text-white transition-colors">
                  Directions & Parking
                </Link>
              </li>

            </ul>
          </div>

          {/* Address & Hours */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-white">
              Location & Hours
            </h4>
            <div className="space-y-2 text-xs text-[#A89D98] leading-relaxed">
              <p>
                {RESTAURANT_INFO.address.street}, {RESTAURANT_INFO.address.locality}, {RESTAURANT_INFO.address.city}, J&K — {RESTAURANT_INFO.address.postalCode}
              </p>
              <p className="text-white/80 font-medium">
                Open Daily: {RESTAURANT_INFO.hours.time}
              </p>
              <p className="text-[#C5A059]">
                Phone: {RESTAURANT_INFO.phone}
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenOwnerGuide}
                className="inline-flex items-center gap-1.5 text-[11px] text-[#A89D98] hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Owner Checklist & Deployment Guide &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Credit Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A6D68]">
          <p>
            Crafted with love for Jammu. &copy; {new Date().getFullYear()} Rasa by Gulab. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
