export interface RestaurantInfo {
  name: string;
  tagline: string;
  shortBio: string;
  heritageBadge: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  hours: {
    days: string;
    time: string;
    breakfastTime: string;
    allDaySnacksTime: string;
    kitchenCloses: string;
  };
  highlights: string[];
}

export const RESTAURANT_HOURS = {
  display: "[hh:mm - hh:mm]",
  days: "Monday – Sunday",
  kitchenCloses: "[hh:mm]",
  note: "Open daily: [hh:mm - hh:mm] [confirm with owner]",
};

export const RESTAURANT_INFO: RestaurantInfo = {
  name: "Rasa by Gulab",
  heritageBadge: "by Gulab · [Since 1912: confirm with owner]",
  tagline: "Pure Vegetarian Heritage Dining & Jammu Specialties [confirm with owner]",
  shortBio: "Carrying forward Gulab's culinary legacy [114-year claim: confirm with owner]. Serving authentic Kalhadi Kulcha, Desi Ghee Rajma Chawal, North Indian Thalis, South Indian Dosas, Chaats, and traditional sweets in Jammu.",
  phone: "[+91 xxxxxxxxxx]",
  whatsappNumber: "[+91 xxxxxxxxxx]",
  email: "[email: confirm with owner]",
  address: {
    street: "Plot 42-A, South Extension, Sector 2",
    locality: "Channi Himmat",
    city: "Jammu",
    state: "Jammu & Kashmir",
    postalCode: "180015",
    country: "India",
    landmark: "Near Wave Mall [confirm with owner]",
  },
  geo: {
    latitude: 32.7058,
    longitude: 74.8732,
  },
  googleMapsUrl: "https://maps.google.com/?q=Rasa+by+Gulab+Channi+Himmat+Jammu+Jammu+and+Kashmir",
  instagramHandle: "@rasabygulab",
  instagramUrl: "https://www.instagram.com/rasabygulab/",
  hours: {
    days: "Monday – Sunday",
    time: "[hh:mm - hh:mm]",
    breakfastTime: "[hh:mm - hh:mm]",
    allDaySnacksTime: "[hh:mm - hh:mm]",
    kitchenCloses: "[hh:mm]",
  },
  highlights: [
    "[100% Shuddh Shakahari: confirm with owner]",
    "Gulab Heritage [confirm with owner]",
    "Jammu Specials: Kalhadi Kulcha & Rajma Chawal",
    "Special Pilgrim Meals [Sample offer, confirm with owner]",
    "Breakfast & Kulhad Chai Counter [confirm with owner]",
  ],
};

export interface Review {
  id: string;
  author: string;
  title: string;
  rating: number;
  ratingPlaceholder: string;
  date: string;
  text: string;
  badge?: string;
  avatarLetter: string;
}

export const GOOGLE_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Simran K. [Sample Guest]",
    title: "Local Guide",
    rating: 5,
    ratingPlaceholder: "[★ Rating placeholder, confirm with owner]",
    date: "[Recent]",
    avatarLetter: "S",
    text: "[Sample review, replace with real Google review]",
  },
  {
    id: "rev-2",
    author: "Dr. R. Sharma [Sample Guest]",
    title: "Jammu Resident",
    rating: 5,
    ratingPlaceholder: "[★ Rating placeholder, confirm with owner]",
    date: "[Recent]",
    badge: "Food Enthusiast",
    avatarLetter: "R",
    text: "[Sample review, replace with real Google review]",
  },
  {
    id: "rev-3",
    author: "Ananya G. [Sample Guest]",
    title: "Channi Himmat Resident",
    rating: 5,
    ratingPlaceholder: "[★ Rating placeholder, confirm with owner]",
    date: "[Recent]",
    avatarLetter: "A",
    text: "[Sample review, replace with real Google review]",
  },
  {
    id: "rev-4",
    author: "Sunil D. [Sample Guest]",
    title: "Jammu Traveler",
    rating: 5,
    ratingPlaceholder: "[★ Rating placeholder, confirm with owner]",
    date: "[Recent]",
    avatarLetter: "S",
    text: "[Sample review, replace with real Google review]",
  },
];
