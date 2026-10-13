"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { useCart } from "@/context/cart-context";
import { ShoppingBag, Calendar, Menu as MenuIcon, X, Sparkles, Instagram, BookOpen } from "lucide-react";

interface NavbarProps {
  onOpenReservation: () => void;
}

export function Navbar({ onOpenReservation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, setIsOpen: setCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DFD8] shadow-xs py-2"
            : "bg-[#FAF7F2]/85 backdrop-blur-xs border-b border-[#E8DFD8]/70 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar Contract: Zone 1 (Wordmark) - Zone 2 (4-5 Nav Links) - Zone 3 (Action) */}
          <div className="flex items-center justify-between gap-8">
            {/* Zone 1: Brand Wordmark with official RASA by Gulab Since 1912 logo */}
            <Link
              href="/"
              className="group flex items-center gap-3 whitespace-nowrap shrink-0"
              aria-label="Rasa by Gulab Since 1912 Home"
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shadow-sm border-2 border-[#C84B31]/30 shrink-0 group-hover:scale-105 group-hover:border-[#C84B31] transition-all bg-white">
                <Image
                  src="/images/rasa_brand_emblem.jpg"
                  alt="RASA by Gulab Since 1912 Logo"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-xl sm:text-2xl font-black tracking-tight text-[#2B2220] group-hover:text-[#C84B31] transition-colors uppercase">
                    Rasa
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full bg-[#C84B31]/10 text-[#C84B31] text-[10px] font-bold tracking-tight">
                    by Gulab
                  </span>
                </div>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-[#8C7A75]">
                  Pure Vegetarian · Jammu
                </span>
              </div>
            </Link>

            {/* Zone 2: Single-line Clean Nav Links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5C4C48]">
              <Link
                href="/menu"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C84B31]/10 text-[#C84B31] hover:bg-[#C84B31] hover:text-white transition-colors font-semibold whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Detailed Menu</span>
                <span className="text-[10px] bg-[#C84B31] text-white px-1.5 py-0.2 rounded-full font-bold group-hover:bg-white group-hover:text-[#C84B31]">
                  Photos
                </span>
              </Link>
              <Link
                href="/#highlights"
                className="hover:text-[#C84B31] transition-colors whitespace-nowrap shrink-0"
              >
                Jammu Specials
              </Link>
              <Link
                href="/#menu"
                className="hover:text-[#C84B31] transition-colors whitespace-nowrap shrink-0"
              >
                Menu Highlights
              </Link>
              <Link
                href="/#order-online"
                className="hover:text-[#C84B31] transition-colors whitespace-nowrap shrink-0 font-semibold text-[#C84B31]"
              >
                Order Online
              </Link>
              <Link
                href="/#story"
                className="hover:text-[#C84B31] transition-colors whitespace-nowrap shrink-0"
              >
                Story of &lsquo;Rasa&rsquo;
              </Link>
              <Link
                href="/#gallery"
                className="hover:text-[#C84B31] transition-colors whitespace-nowrap shrink-0"
              >
                Gallery
              </Link>
              <Link
                href="/#reviews"
                className="hover:text-[#C84B31] transition-colors whitespace-nowrap shrink-0"
              >
                Reviews
              </Link>
              <Link
                href="/#visit"
                className="hover:text-[#C84B31] transition-colors whitespace-nowrap shrink-0"
              >
                Visit Us
              </Link>
            </nav>

            {/* Zone 3: Primary Action & Controls */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Pure Veg Tag */}
              <div className="hidden xl:flex items-center gap-1 text-[10px] font-semibold text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-1 rounded-md border border-[#C8E6C9] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
                <span>[Shuddh Shakahari: confirm with owner]</span>
              </div>

              {/* Instagram Link */}
              <a
                href="https://www.instagram.com/rasabygulab/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-[#F5EFEB] hover:bg-[#EBDDD4] text-[#C84B31] transition-colors cursor-pointer"
                title="Follow @rasabygulab on Instagram"
                aria-label="Follow Rasa by Gulab on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* Cart Drawer Trigger */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2.5 rounded-full bg-[#F5EFEB] hover:bg-[#EBDDD4] text-[#2B2220] transition-colors cursor-pointer"
                aria-label={`View order bag with ${totalItems} items`}
              >
                <ShoppingBag className="w-4 h-4 text-[#2B2220]" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C84B31] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Table Reservation Button */}
              <button
                onClick={onOpenReservation}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#C84B31] hover:bg-[#A63820] rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Reserve Table</span>
              </button>

              {/* Mobile menu hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-[#5C4C48] hover:text-[#2B2220] rounded-md"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile slide menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF7F2] border-b border-[#E8DFD8] px-4 pt-3 pb-6 space-y-3">
            <div className="flex items-center gap-2 py-1 px-2 text-xs font-semibold text-[#2E7D32] bg-[#E8F5E9] rounded-lg">
              <span className="w-2 h-2 rounded-full bg-[#2E7D32]" />
              <span>100% Pure Vegetarian · Gulab Heritage [confirm with owner]</span>
            </div>

            <nav className="flex flex-col space-y-2.5 text-base font-medium text-[#2B2220]">
              <Link
                href="/menu"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-xl bg-[#C84B31]/10 text-[#C84B31] font-semibold flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>Detailed Menu (Multi-Photos)</span>
                </div>
                <span className="text-[10px] bg-[#C84B31] text-white px-2 py-0.5 rounded-full font-bold">
                  View All
                </span>
              </Link>
              <Link
                href="/#highlights"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 px-2 rounded hover:bg-[#F5EFEB]"
              >
                Jammu Specials & Signatures
              </Link>
              <Link
                href="/#menu"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 px-2 rounded hover:bg-[#F5EFEB]"
              >
                Menu Highlights
              </Link>
              <Link
                href="/#story"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 px-2 rounded hover:bg-[#F5EFEB]"
              >
                [Heritage Story: confirm with owner]
              </Link>
              <Link
                href="/#order-online"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 px-2 rounded hover:bg-[#F5EFEB] font-semibold text-[#C84B31]"
              >
                Order Online
              </Link>
              <Link
                href="/#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 px-2 rounded hover:bg-[#F5EFEB]"
              >
                Instagram Gallery
              </Link>
              <Link
                href="/#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 px-2 rounded hover:bg-[#F5EFEB]"
              >
                Google Reviews
              </Link>
              <Link
                href="/#visit"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 px-2 rounded hover:bg-[#F5EFEB]"
              >
                Visit & Contact
              </Link>
            </nav>

            <div className="pt-2 border-t border-[#E8DFD8] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-[#C84B31] rounded-lg cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Table</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
