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

export const RESTAURANT_INFO: RestaurantInfo = {
  name: "Rasa by Gulab",
  heritageBadge: "by Gulab · Since 1912",
  tagline: "Pure Vegetarian Heritage Dining, Jammu Specialties & Iconic Sweets Since 1912",
  shortBio: "Carrying forward Gulab's 114-year legacy of culinary craftsmanship. Serving Jammu's finest pure vegetarian feast—from authentic Kalhadi Kulcha and Rajma Chawal with Desi Ghee to North Indian Thalis, South Indian Dosas, Chaats, and legendary Bengali & Desi Ghee Sweets.",
  phone: "+91 94191 98765",
  whatsappNumber: "919419198765",
  email: "hello@rasabygulab.com",
  address: {
    street: "Plot 42-A, South Extension, Sector 2",
    locality: "Channi Himmat",
    city: "Jammu",
    state: "Jammu & Kashmir",
    postalCode: "180015",
    country: "India",
    landmark: "Near Wave Mall & Heritage Chowk",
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
    time: "06:00 AM – 11:00 PM",
    breakfastTime: "06:00 AM – 11:00 AM",
    allDaySnacksTime: "11:00 AM – 10:00 PM",
    kitchenCloses: "10:30 PM",
  },
  highlights: [
    "100% Pure Vegetarian (Shuddh Shakahari)",
    "Gulab Heritage Since 1912",
    "Jammu Specials: Kalhadi Kulcha & Rajma Chawal",
    "Special Yatri Meals (₹50) for Pilgrims",
    "Breakfast from 6:00 AM · Kulhad Chai Counter",
  ],
};

export interface Review {
  id: string;
  author: string;
  title: string;
  rating: number;
  date: string;
  text: string;
  badge?: string;
  avatarLetter: string;
}

export const GOOGLE_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Simran Kour",
    title: "Local Guide · 42 Reviews",
    rating: 5,
    date: "1 week ago",
    badge: "Verified Local Guide",
    avatarLetter: "S",
    text: "Rasa by Gulab has set a new benchmark in Jammu! Their Kalhadi Kulcha is the crispiest, creamiest authentic preparation you will find in Channi Himmat. Followed it with Raj Kachori and Rabri Ras Malai. Outstanding cleanliness and courteous staff.",
  },
  {
    id: "rev-2",
    author: "Dr. Raghav Sharma",
    title: "Jammu Resident",
    rating: 5,
    date: "2 weeks ago",
    badge: "Food Connoisseur",
    avatarLetter: "R",
    text: "Gulab has been my family's favorite sweet shop for generations, and Rasa brings that 1912 legacy into a modern fine-dining ambiance. The Rajma Rice with pure Desi Ghee took me straight back to authentic Dogra comfort food. Must-visit!",
  },
  {
    id: "rev-3",
    author: "Ananya Gupta",
    title: "Channi Himmat Resident",
    rating: 5,
    date: "A month ago",
    badge: "Regular Visitor",
    avatarLetter: "A",
    text: "We ordered the Thali Deluxe for dinner and Choley Bhaturey for Sunday morning breakfast. The Bhature were non-greasy, the Dal Makhani rich and buttery, and the Gulab Jamuns melted in the mouth. Love their WhatsApp ordering service!",
  },
  {
    id: "rev-4",
    author: "Sunil Dogra",
    title: "Mata Vaishno Devi Yatri",
    rating: 5,
    date: "3 weeks ago",
    badge: "Verified Pilgrim",
    avatarLetter: "S",
    text: "Stopped by for the ₹50 Yatri Meal on our way from Katra. Clean, piping-hot Rajma Rice and soothing Kulhad Chai. Hats off to Rasa by Gulab for keeping wholesome, blessed food accessible to every traveler.",
  },
];
