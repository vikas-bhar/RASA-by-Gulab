import { RESTAURANT_HOURS } from "./restaurant-info";

export interface PromoOffer {
  id: string;
  type: "offer";
  title: string;
  subtitle: string;
  highlightBadge: string;
  promoCode?: string;
  discountTag: string;
  validity: string;
  image: string;
  description: string;
  terms: string[];
  ctaText: string;
  whatsappMessage: string;
}

export interface FoodBlog {
  id: string;
  type: "blog";
  title: string;
  subtitle: string;
  author: string;
  readTime: string;
  publishedDate: string;
  category: string;
  image: string;
  summary: string;
  content: string[];
  tags: string[];
}

export type FeedItem = PromoOffer | FoodBlog;

export const HERO_FEED_ITEMS: FeedItem[] = [
  {
    id: "offer-yatri-sample",
    type: "offer",
    title: "[Sample offer, confirm with owner]",
    subtitle: "Nutritious, pure vegetarian meal packed for pilgrims & travelers in Jammu [confirm with owner].",
    highlightBadge: "Sample Offer",
    promoCode: "[Sample promo code, confirm with owner]",
    discountTag: "[Sample price, confirm with owner]",
    validity: `Daily ${RESTAURANT_HOURS.display}`,
    image: "/images/jammu_rajma_rice_1791574634263.jpg",
    description: "[Sample offer description: Honoring Jammu's tradition of hospitality with wholesome vegetarian meals. Details to be confirmed with owner].",
    terms: [
      "[Sample term: Available for dine-in and takeaway at Channi Himmat outlet]",
      "[Sample term: Valid for pilgrims and travelers daily]",
      "[Sample term: Group orders with prior notice, confirm with owner]",
    ],
    ctaText: "Inquire via WhatsApp",
    whatsappMessage: "Hi Rasa by Gulab! I would like to inquire about current meal offers and specials.",
  },
  {
    id: "blog-kalhadi-culture",
    type: "blog",
    title: "The Kalhadi Chronicles: Jammu’s Artisanal Cheese",
    subtitle: "From high-altitude pastoral valleys to the sizzling griddle in Channi Himmat.",
    author: "Culinary Highlights",
    readTime: "3 min read",
    publishedDate: "Preview",
    category: "Food Heritage",
    image: "/images/jammu_kalhadi_kulcha_1791574645368.jpg",
    summary: "Known as the indigenous cheese of the Jammu hills, Kalhadi is a dense, sun-ripened cheese that crisps on the crust while staying gooey within.",
    content: [
      "Kalhadi (traditionally prepared in the Jammu hills) is an indigenous raw milk cheese prepared in the Shivalik and Pir Panjal ranges.",
      "Molded into flat discs and sun-dried, it develops a firm, golden crust when seared.",
      "Served tucked inside freshly baked Jammu kulchas with tangy anardana chutney and slivered onions.",
    ],
    tags: ["Jammu Heritage", "Kalhadi Cheese", "Artisanal"],
  },
  {
    id: "offer-festive-sweets",
    type: "offer",
    title: "Celebration Sweets Platter [Sample offer, confirm with owner]",
    subtitle: "Traditional Gulab recipe: soft melt-in-the-mouth sweets [confirm with owner].",
    highlightBadge: "Sample Offer",
    promoCode: "[Sample code, confirm with owner]",
    discountTag: "[Sample offer, confirm with owner]",
    validity: "Subject to confirmation with owner",
    image: "/images/rasa_gulab_sweets_platter_1791582054346.jpg",
    description: "[Sample offer description: Sweet assortments hand-crafted using traditional recipes. Confirm exact details with owner].",
    terms: [
      "[Sample term: Subject to owner confirmation]",
      "[Sample term: Delivery & takeaway availability to be confirmed]",
    ],
    ctaText: "Inquire on WhatsApp",
    whatsappMessage: "Hi Rasa by Gulab! I would like to inquire about sweet platters and festive gifting.",
  },
  {
    id: "blog-desi-ghee-rajma",
    type: "blog",
    title: "Why Jammu’s Desi Ghee Rajma Chawal is Legendary",
    subtitle: "Red kidney beans, mountain spices, and gentle slow-simmering.",
    author: "Culinary Notes",
    readTime: "4 min read",
    publishedDate: "Preview",
    category: "Culinary Craft",
    image: "/images/jammu_rajma_rice_1791574634263.jpg",
    summary: "Discover why the small red kidney beans grown in the Jammu hills offer a distinctive sweet, creamy flavor profile.",
    content: [
      "Authentic Rajma Chawal is an emotional staple of Jammu cuisine.",
      "Prepared with unpolished hill red beans soaked and slow-cooked with hing, ginger powder, and aromatic whole spices.",
      "Finished with pure desi ghee poured before serving over fragrant steamed basmati rice with local anardana chutney.",
    ],
    tags: ["Rajma Chawal", "Desi Ghee", "Jammu Comfort Food"],
  },
];
