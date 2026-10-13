import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "600", "700", "800"],
  adjustFontFallback: false,
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  adjustFontFallback: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Rasa by Gulab",
  description: "Concept website preview for Rasa by Gulab, Jammu",
  authors: [{ name: "Rasa by Gulab [Concept Preview]" }],
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Rasa by Gulab",
    description: "Concept website preview for Rasa by Gulab, Jammu",
    siteName: "Rasa by Gulab",
    images: [
      {
        url: "/images/jammu_kalhadi_kulcha_1791574645368.jpg",
        width: 1200,
        height: 675,
        alt: "Jammu Kalhadi Kulcha concept at Rasa by Gulab",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rasa by Gulab",
    description: "Concept website preview for Rasa by Gulab, Jammu",
    images: ["/images/jammu_kalhadi_kulcha_1791574645368.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable} scroll-smooth`}>
      <head>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="theme-color" content="#FAF7F2" />
      </head>
      <body className="font-sans antialiased bg-[#FAF7F2] text-[#2B2220] selection:bg-[#E8B4B8]/40 selection:text-[#2B2220] overflow-x-hidden min-w-[320px]">
        {/* Thin Banner at the very top of every page */}
        <div className="bg-[#211A18] text-[#E8DFD8] text-center text-[11px] sm:text-xs py-1.5 px-3 font-mono border-b border-[#3D322F] sticky top-0 z-50">
          Design concept preview. Not the official website. Items marked [sample] are placeholders.
        </div>

        {children}
      </body>
    </html>
  );
}
