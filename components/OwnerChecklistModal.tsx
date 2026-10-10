"use client";

import React, { useState } from "react";
import { RESTAURANT_INFO } from "@/data/restaurant-info";
import { X, CheckSquare, Square, Rocket, Globe, Share2, Copy, Check } from "lucide-react";

interface OwnerChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OwnerChecklistModal({ isOpen, onClose }: OwnerChecklistModalProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    logo: false,
    menu: false,
    photos: true,
    hours: true,
    whatsapp: true,
    gmb: true,
    vercel: false,
    domain: false,
  });

  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copyDeploymentCommands = () => {
    const text = `npm run build\nvercel deploy --prod`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-2xl border border-[#E8DFD8] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-white border-b border-[#E8DFD8] flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#A84A57]">
              Client Handover Deliverable
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2B2220]">
              Owner Checklist & Deployment Guide
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5EFEB] text-[#5C4C48] cursor-pointer"
            aria-label="Close owner guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-sm text-[#5C4C48]">
          {/* Section 1: Content Checklist from Owner */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#2B2220] flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#A84A57]" />
              <span>1. Owner Content Checklist</span>
            </h4>
            <p className="text-xs text-[#6C5B56]">
              Items needed from the Rasa by Gulab management to transition from initial configuration to live production:
            </p>

            <div className="space-y-2 bg-white p-4 rounded-xl border border-[#E8DFD8]">
              <div
                onClick={() => toggleCheck("logo")}
                className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-[#FAF7F2]"
              >
                {checkedItems.logo ? (
                  <CheckSquare className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#8C7A75] shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold text-xs text-[#2B2220]">Vector Logo / Brand Wordmark:</span>
                  <p className="text-[11px] text-[#6C5B56]">
                    High-res SVG or transparent PNG file for the header brand mark.
                  </p>
                </div>
              </div>

              <div
                onClick={() => toggleCheck("menu")}
                className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-[#FAF7F2]"
              >
                {checkedItems.menu ? (
                  <CheckSquare className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#8C7A75] shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold text-xs text-[#2B2220]">Final Verified Menu & Pricing:</span>
                  <p className="text-[11px] text-[#6C5B56]">
                    Final list of items, seasonal specials, prices in ₹, and tax disclosure (update in <code>/data/menu-data.ts</code>).
                  </p>
                </div>
              </div>

              <div
                onClick={() => toggleCheck("photos")}
                className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-[#FAF7F2]"
              >
                {checkedItems.photos ? (
                  <CheckSquare className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#8C7A75] shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold text-xs text-[#2B2220]">Real Food & Interior Photos:</span>
                  <p className="text-[11px] text-[#6C5B56]">
                    Drop cafe photography into <code>/public/images/</code> (already configured with high-res bakery assets).
                  </p>
                </div>
              </div>

              <div
                onClick={() => toggleCheck("hours")}
                className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-[#FAF7F2]"
              >
                {checkedItems.hours ? (
                  <CheckSquare className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#8C7A75] shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold text-xs text-[#2B2220]">Operational Hours & Holiday Schedule:</span>
                  <p className="text-[11px] text-[#6C5B56]">
                    Currently configured as 10:00 AM – 11:00 PM (Monday through Sunday).
                  </p>
                </div>
              </div>

              <div
                onClick={() => toggleCheck("whatsapp")}
                className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-[#FAF7F2]"
              >
                {checkedItems.whatsapp ? (
                  <CheckSquare className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#8C7A75] shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold text-xs text-[#2B2220]">Official WhatsApp Business Number:</span>
                  <p className="text-[11px] text-[#6C5B56]">
                    Currently mapped to +91 94191 98765 in <code>/data/restaurant-info.ts</code>.
                  </p>
                </div>
              </div>

              <div
                onClick={() => toggleCheck("gmb")}
                className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-[#FAF7F2]"
              >
                {checkedItems.gmb ? (
                  <CheckSquare className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#8C7A75] shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold text-xs text-[#2B2220]">Google Business Profile CID / Share Link:</span>
                  <p className="text-[11px] text-[#6C5B56]">
                    For 1-click Google review link and live directions synchronization.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Vercel Deployment Steps */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#2B2220] flex items-center gap-2">
              <Rocket className="w-4 h-4 text-[#A84A57]" />
              <span>2. Vercel Deployment Steps (Zero-Config)</span>
            </h4>

            <div className="bg-white p-4 rounded-xl border border-[#E8DFD8] space-y-3 text-xs">
              <div className="space-y-1">
                <span className="font-bold text-[#2B2220]">Step A: Connect GitHub Repository</span>
                <p className="text-[#6C5B56]">
                  Push code to GitHub: <code>git push origin main</code>. Go to <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-[#A84A57] underline">vercel.com</a> &rarr; <em>Add New Project</em> &rarr; <em>Import Git Repository</em>.
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-[#2B2220]">Step B: Framework Preset</span>
                <p className="text-[#6C5B56]">
                  Vercel automatically detects <strong>Next.js</strong>. Build command is <code>npm run build</code> and Output Directory is <code>.next</code>.
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-[#2B2220]">Step C: Custom Domain Setup (e.g. rasabygulab.com)</span>
                <p className="text-[#6C5B56]">
                  In Vercel project settings &rarr; <strong>Domains</strong> &rarr; enter <code>rasabygulab.com</code>. Add the provided CNAME / A-Record DNS entries in GoDaddy, Namecheap, or Hostinger. Free automatic SSL will provision in 60 seconds.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-[#E8DFD8]">
                <code className="text-[11px] bg-[#FAF7F2] px-2 py-1 rounded text-[#2B2220]">
                  npm run build
                </code>
                <button
                  onClick={copyDeploymentCommands}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#A84A57] hover:underline cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy commands"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAF7F2] border-t border-[#E8DFD8] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#2B2220] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
