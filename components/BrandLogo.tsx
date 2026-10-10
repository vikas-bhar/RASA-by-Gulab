"use client";

import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "emblem" | "vector";
}

export function BrandLogo({
  className = "",
  size = "md",
  variant = "emblem",
}: BrandLogoProps) {
  const dimensions = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-20 h-20",
    xl: "w-28 h-28",
  }[size];

  return (
    <div
      className={`relative ${dimensions} rounded-full overflow-hidden shadow-sm border-2 border-[#C84B31]/30 bg-white shrink-0 ${className}`}
    >
      <Image
        src={variant === "emblem" ? "/images/rasa_brand_emblem.jpg" : "/images/rasa_logo.svg"}
        alt="RASA by Gulab Since 1912 Royal Emblem Logo"
        fill
        priority
        className="object-cover"
      />
    </div>
  );
}
