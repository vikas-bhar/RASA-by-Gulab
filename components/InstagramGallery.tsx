"use client";

import React, { useState } from "react";
import Image from "next/image";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { Instagram, ExternalLink, X } from "lucide-react";

interface InstaPost {
  id: string;
  image: string;
  caption: string;
  date: string;
}

const INSTA_POSTS: InstaPost[] = [
  {
    id: "post-1",
    image: "/images/jammu_kalhadi_kulcha_1791574645368.jpg",
    caption: "The iconic Jammu Kalhadi Kulcha! Golden, pan-crisped, and filled with Dogra Kaladi cheese and tangy chutney. 🧀✨ #KalhadiKulcha #JammuSpecial #RasaByGulab",
    date: "[Recent]",
  },
  {
    id: "post-2",
    image: "/images/jammu_rajma_rice_1791574634263.jpg",
    caption: "Nothing comforts the soul like Jammu's own Rajma Chawal with a fragrant dollop of pure Desi Ghee. Comfort on a plate. 🍛❤️ #RajmaChawal #DograFood #JammuEats",
    date: "[Recent]",
  },
  {
    id: "post-3",
    image: "/images/rasa_choley_bhaturey_1791574670334.jpg",
    caption: "Morning breakfast ritual: Golden puffed bhaturas with spiced choley & pickled carrots. 🥟 #CholeyBhaturey #BreakfastInJammu",
    date: "[Recent]",
  },
  {
    id: "post-4",
    image: "/images/rasa_raj_kachori_1791574658570.jpg",
    caption: "The King of Chaats: Crispy Raj Kachori bursting with sprouts, chilled dahi, tangy saunth & ruby pomegranate pearls. 🫓 #RajKachori #ChaatLovers",
    date: "[Recent]",
  },
  {
    id: "post-5",
    image: "/images/rasa_thali_deluxe_1791574688016.jpg",
    caption: "Grand Thali Deluxe: Dal Makhani, Kadhai Paneer, Mix Veg, Lachha Paratha, Butter Naan & 2 Gulab Jamuns. Pure vegetarian feast. 🍽️✨ #ThaliDeluxe #PureVeg",
    date: "[Recent]",
  },
  {
    id: "post-6",
    image: "/images/hero_rasa_ambience_1791568482406.jpg",
    caption: "Welcoming you to our warm dining sanctuary in Channi Himmat, Jammu. 🌹🏛️ #RasaByGulab #JammuRestaurants",
    date: "[Recent]",
  },
];

export function InstagramGallery() {
  const [activePost, setActivePost] = useState<InstaPost | null>(null);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <a
              href="https://www.instagram.com/rasabygulab/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C84B31] hover:underline"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@rasabygulab on Instagram &rarr;</span>
            </a>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2B2220]">
              Moments from the Restaurant
            </h2>
            <p className="text-sm text-[#5C4C48] max-w-lg">
              Follow <strong className="text-[#2B2220]">@rasabygulab</strong> on Instagram for real photos, customer stories, and daily kitchen specials.
            </p>
          </div>

          {/* Follow us Button */}
          <div className="shrink-0">
            <a
              href="https://www.instagram.com/rasabygulab/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C84B31] hover:bg-[#A63820] text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow @rasabygulab</span>
            </a>
          </div>
        </div>

        {/* 6-Card Instagram Grid without fabricated counts */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTA_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setActivePost(post)}
              className="group relative aspect-square rounded-xl overflow-hidden bg-[#EBDDD4] border border-[#E8DFD8] cursor-pointer shadow-2xs hover:shadow-md transition-all duration-200"
            >
              <Image
                src={post.image}
                alt="Instagram post preview from Rasa by Gulab"
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover group-hover:scale-106 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />

              {/* Clean Instagram Hover Overlay without view counts */}
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-2 text-white p-3 text-center">
                <Instagram className="w-5 h-5 text-white" />
                <span className="text-xs font-semibold tracking-wide">
                  View Post
                </span>
                <span className="text-[10px] text-white/80 font-mono">
                  [Sample post]
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Post Zoom Modal */}
        {activePost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E8DFD8] flex flex-col md:flex-row">
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-[#2B2220] shadow-xs cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              <div className="relative aspect-square md:w-1/2 bg-[#EBDDD4]">
                <Image
                  src={activePost.image}
                  alt="Post preview"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption & Clean Link */}
              <div className="p-6 md:w-1/2 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#E8B4B8]/40 border border-[#D8828F]/40 flex items-center justify-center text-[#A84A57] font-serif font-bold text-xs">
                      R
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#2B2220]">@rasabygulab</p>
                      <p className="text-[10px] text-[#8C7A75]">Channi Himmat, Jammu</p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#5C4C48] leading-relaxed">
                    {activePost.caption}
                  </p>

                  <p className="text-[11px] text-[#8C7A75] font-mono">
                    [Sample post preview]
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8DFD8] flex items-center justify-between">
                  <span className="text-xs text-[#8C7A75]">
                    Instagram Concept Preview
                  </span>

                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#A84A57] hover:underline"
                  >
                    <span>Open Instagram</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
