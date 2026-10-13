"use client";

import React, { useState } from "react";
import { CartProvider } from "@/context/cart-context";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignatureHighlights } from "@/components/SignatureHighlights";
import { FullMenu } from "@/components/FullMenu";
import { OrderOnlineSection } from "@/components/OrderOnlineSection";
import { AboutSection } from "@/components/AboutSection";
import { InstagramGallery } from "@/components/InstagramGallery";
import { ReviewsSection } from "@/components/ReviewsSection";
import { VisitUsSection } from "@/components/VisitUsSection";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { ReservationModal } from "@/components/ReservationModal";
import { OrderCartDrawer } from "@/components/OrderCartDrawer";
import { MenuPdfModal } from "@/components/MenuPdfModal";

export default function HomePage() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#FAF7F2] text-[#2B2220] flex flex-col selection:bg-[#E8B4B8] selection:text-[#2B2220]">
        {/* Navigation */}
        <Navbar
          onOpenReservation={() => setReservationOpen(true)}
        />

        {/* Main Content Sections */}
        <main className="flex-1">
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: Signature Items / Highlights */}
          <SignatureHighlights />

          {/* Section 3: Full Menu (Tabbed by category + Downloadable PDF) */}
          <FullMenu onOpenPdfModal={() => setPdfModalOpen(true)} />

          {/* Section 4: Order Online (Direct WhatsApp, Zomato, Swiggy) */}
          <OrderOnlineSection />

          {/* Section 5: About ("Rasa by Gulab" story & philosophy) */}
          <AboutSection />

          {/* Section 6: Gallery (Instagram-style feed + Follow button) */}
          <InstagramGallery />

          {/* Section 7: Reviews (Google reviews placeholder + Star ratings) */}
          <ReviewsSection />

          {/* Section 8: Visit Us (Embedded Google Map, address, hours, click-to-call) */}
          <VisitUsSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Mobile Sticky Bar: Call | Order | Directions */}
        <MobileStickyBar />

        {/* Interactive Modals & Drawers */}
        <ReservationModal
          isOpen={reservationOpen}
          onClose={() => setReservationOpen(false)}
        />

        <OrderCartDrawer />

        <MenuPdfModal
          isOpen={pdfModalOpen}
          onClose={() => setPdfModalOpen(false)}
        />
      </div>
    </CartProvider>
  );
}
