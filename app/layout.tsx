import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "RASA by Gulab Since 1912 | Pure Vegetarian Restaurant & Sweets in Jammu",
  description:
    "Savor Jammu's authentic Kalhadi Kulcha, Desi Ghee Rajma Chawal, North Indian Thalis, South Indian Dosas & iconic Gulab Sweets Since 1912 in Channi Himmat, Jammu. Order on WhatsApp.",
  keywords: [
    "Rasa by Gulab",
    "Rasa Jammu",
    "Gulab Sweets Jammu",
    "Kalhadi Kulcha Jammu",
    "Rajma Chawal Jammu",
    "best pure veg restaurant Jammu",
    "Channi Himmat restaurant",
    "Thali in Jammu",
    "Yatri meals Jammu",
    "South Indian dosa Jammu",
    "Chaat Jammu",
  ],
  authors: [{ name: "Rasa by Gulab" }],
  creator: "Rasa by Gulab",
  publisher: "Rasa by Gulab",
  metadataBase: new URL(process.env.APP_URL || "https://rasabygulab.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "RASA by Gulab Since 1912 | Pure Veg Restaurant & Sweets in Jammu",
    description:
      "Jammu's authentic Kalhadi Kulcha, Desi Ghee Rajma Chawal, Deluxe Thalis, and iconic Gulab sweets Since 1912. Order on WhatsApp or reserve a table.",
    url: "/",
    siteName: "Rasa by Gulab",
    images: [
      {
        url: "/images/jammu_kalhadi_kulcha_1791574645368.jpg",
        width: 1200,
        height: 675,
        alt: "Famous Jammu Kalhadi Kulcha at Rasa by Gulab",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RASA by Gulab Since 1912 | Pure Veg Restaurant & Sweets in Jammu",
    description:
      "Jammu's authentic Kalhadi Kulcha, Desi Ghee Rajma Chawal, Deluxe Thalis, and iconic Gulab sweets Since 1912.",
    images: ["/images/jammu_kalhadi_kulcha_1791574645368.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Schema.org Restaurant + CafeOrCoffeeShop + LocalBusiness structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "Bakery", "CafeOrCoffeeShop"],
    "name": "RASA by Gulab",
    "image": [
      "https://rasabygulab.com/images/jammu_kalhadi_kulcha_1791574645368.jpg",
      "https://rasabygulab.com/images/jammu_rajma_rice_1791574634263.jpg",
      "https://rasabygulab.com/images/rasa_thali_deluxe_1791574688016.jpg"
    ],
    "@id": "https://rasabygulab.com/#restaurant",
    "url": "https://rasabygulab.com",
    "telephone": "+919419198765",
    "priceRange": "₹₹",
    "servesCuisine": [
      "Pure Vegetarian",
      "Jammu Regional Specialties",
      "North Indian",
      "South Indian",
      "Traditional Indian Sweets",
      "Chaat & Street Food"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Plot 42-A, South Extension, Sector 2, Channi Himmat",
      "addressLocality": "Jammu",
      "addressRegion": "Jammu and Kashmir",
      "postalCode": "180015",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.7058,
      "longitude": 74.8732
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "10:00",
        "closes": "23:00"
      }
    ],
    "hasMenu": "https://rasabygulab.com/#menu",
    "sameAs": [
      "https://instagram.com/rasabygulab"
    ],
    "potentialAction": {
      "@type": "OrderAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://wa.me/919419198765",
        "inLanguage": "en-US",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ]
      },
      "result": {
        "@type": "FoodEstablishmentReservation",
        "name": "Table Reservation or Takeaway"
      }
    }
  };

  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="theme-color" content="#FAF7F2" />
      </head>
      <body className="font-sans antialiased bg-[#FAF7F2] text-[#2B2220] selection:bg-[#E8B4B8]/40 selection:text-[#2B2220]">
        {children}
      </body>
    </html>
  );
}
