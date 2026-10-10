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
    id: "offer-yatri-50",
    type: "offer",
    title: "Special Jammu Yatri Meal at ₹50",
    subtitle: "Nutritious, pure vegetarian thali packed specially for Mata Vaishno Devi pilgrims & travellers in Jammu.",
    highlightBadge: "Pilgrim Special",
    promoCode: "YATRI50",
    discountTag: "₹50 Only",
    validity: "Daily 06:00 AM – 10:30 PM",
    image: "/images/jammu_rajma_rice_1791574634263.jpg",
    description: "Honoring Jammu's sacred tradition of hospitality. Our Yatri Meal includes steaming Kashmiri Rajma, fragrant rice, fresh rotis, pickle, and Gulab sweet — prepared in 100% clean, pure vegetarian kitchen.",
    terms: [
      "Available for dine-in and takeaway at Channi Himmat outlet",
      "Valid for pilgrims and all travelers daily",
      "Special bulk packaging available for group buses with prior notice",
    ],
    ctaText: "Order Yatri Meal",
    whatsappMessage: "Hi Rasa by Gulab! I would like to order the Special Jammu Yatri Meal (₹50) for pickup/dining.",
  },
  {
    id: "blog-kalhadi-culture",
    type: "blog",
    title: "The Kalhadi Chronicles: Jammu’s Artisanal Cheese",
    subtitle: "From high-altitude Gujjar settlements in Udhampur to our sizzling clay griddle in Channi Himmat.",
    author: "Rasa Culinary Team",
    readTime: "3 min read",
    publishedDate: "October 2026",
    category: "Food Heritage",
    image: "/images/jammu_kalhadi_kulcha_1791574645368.jpg",
    summary: "Known as the 'Mozzarella of Jammu', Kalhadi is a dense, sun-ripened indigenous cheese with a sour, salted profile that crisps up on the outside while staying gooey within.",
    content: [
      "Kalhadi (also known as Maish Krej in Kashmir or Kalari in Jammu hills) is an ancient raw milk cheese prepared predominantly by the nomadic Gujjar-Bakarwal shepherds in the Shivalik and Pir Panjal ranges.",
      "Unlike paneer which is coagulated using acid and pressed soft, Kalhadi is coagulated with sour whey, molded into flat discs, and sun-dried until a firm, golden rind develops.",
      "At Rasa by Gulab, we source our Kalhadi directly from traditional highland producers. We slow-sear each disc on a heavy iron tawa with pure desi ghee until blistered and crunchy on both crusts, then tuck it inside freshly baked Jammu kulchas topped with tangy anardana (wild pomegranate) chutney and slivered onions.",
    ],
    tags: ["Jammu Heritage", "Kalhadi Cheese", "Street Food", "Artisanal"],
  },
  {
    id: "offer-festive-sweets",
    type: "offer",
    title: "Complimentary Gulab Jamun Box (₹499+)",
    subtitle: "Celebrate with our 112-year heritage recipe: melt-in-the-mouth soft gulab jamuns in pure desi ghee.",
    highlightBadge: "Heritage Sweet",
    promoCode: "SWEET1912",
    discountTag: "Free Sweet Box",
    validity: "Valid on orders above ₹499",
    image: "/images/rasa_gulab_sweets_platter_1791582054346.jpg",
    description: "Every order of ₹499 or more comes with a complimentary box of our legendary Gulab Jamuns or seasonal Kaju sweets, hand-crafted using fresh khoya and pure cow ghee.",
    terms: [
      "Applicable on all WhatsApp delivery orders and takeaway packs",
      "1 free box per transaction",
      "Mention promo code SWEET1912 when ordering",
    ],
    ctaText: "Claim Free Sweets",
    whatsappMessage: "Hi Rasa by Gulab! I am ordering above ₹499 and would like to claim the complimentary Gulab Jamun box with code SWEET1912.",
  },
  {
    id: "blog-desi-ghee-rajma",
    type: "blog",
    title: "Why Jammu’s Desi Ghee Rajma Chawal is Legendary",
    subtitle: "Small red Kashmiri beans, mountain water, and 6 hours of gentle simmering in heavy copper vessels.",
    author: "Head Chef, Rasa",
    readTime: "4 min read",
    publishedDate: "October 2026",
    category: "Culinary Craft",
    image: "/images/jammu_rajma_rice_1791574634263.jpg",
    summary: "Discover why the tiny red kidney beans grown in Bhaderwah and Marwah taste completely distinct from ordinary commercial varieties.",
    content: [
      "Anyone who has visited Jammu remembers their first encounter with authentic Rajma Chawal. It is not just kidney beans with rice — it is an emotional embrace served on an enamel thali.",
      "We select unpolished Bhaderwah Rajma — smaller in grain, dense in flavor, and naturally sweet. These beans are soaked overnight and slow-cooked for over five hours with hing (asafoetida), dry ginger powder (sonth), whole cloves, and mountain bay leaves.",
      "The crowning glory is a ladle of sizzling A2 cow desi ghee poured right before serving over steaming basmati rice, accompanied by spicy amchoor chutney, local radish curls, and crisp papad.",
    ],
    tags: ["Rajma Chawal", "Desi Ghee", "Jammu Comfort Food"],
  },
  {
    id: "offer-breakfast-combo",
    type: "offer",
    title: "Morning Ritual: Filter Coffee & Dosa @ ₹149",
    subtitle: "Crispy golden Mysore or Masala Dosa + steaming South Indian Degree Filter Coffee every morning.",
    highlightBadge: "Breakfast Special",
    promoCode: "MORNING149",
    discountTag: "Save 30%",
    validity: "Daily 06:00 AM – 11:00 AM",
    image: "/images/rasa_masala_dosa_1791582043385.jpg",
    description: "Start your morning with our freshly fermented batter dosas, churned with real butter and paired with piping hot coconut chutney, tomato onion relish, and slow-brewed chicory-aroma filter coffee.",
    terms: [
      "Valid exclusively during morning breakfast hours (6 AM to 11 AM)",
      "Applicable for dine-in at our sunny Channi Himmat veranda",
      "Choice of Plain, Masala, or Podi Dosa",
    ],
    ctaText: "Reserve Breakfast",
    whatsappMessage: "Hi Rasa by Gulab! I would like to reserve a table for the Morning Ritual Filter Coffee & Dosa Combo (₹149).",
  },
];
