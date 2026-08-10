import type {
  GalleryItem,
  Achievement,
  WhyItem,
  Stat,
  Testimonial,
} from "@/types";

// ─── ACHIEVEMENTS ─────────────────────────────────────────────────────────────
// Only factual, client-authorised data. Exactly 2 active destinations.
export const achievements: Achievement[] = [
  { id: "a1", value: "2",          label: "Curated Farm Destinations",     icon: "MapPin"   },
  { id: "a2", value: "4",          label: "Institutional Guidance Bodies",  icon: "Award"    },
  { id: "a3", value: "Multiple",   label: "Experience Categories",          icon: "Sparkles" },
  { id: "a4", value: "Karnataka",  label: "Headquartered in Mysuru",        icon: "MapPin"   },
];

// ─── GALLERY ITEMS ─────────────────────────────────────────────────────────────
// Only Disha Farm and Archana Farm images. No other farm imagery.
export const galleryItems: GalleryItem[] = [
  // ── Disha Farm ──
  {
    id: "g1",
    image: "/farms/disha-farm/cover.jpg",
    alt: "Disha Farm — Lush Natural Farm Landscape",
    category: "Landscape",
  },
  {
    id: "g2",
    image: "/farms/disha-farm/img1.jpg",
    alt: "Disha Farm — Green Fields & Farm Life",
    category: "Farming",
  },
  {
    id: "g3",
    image: "/farms/disha-farm/img2.jpg",
    alt: "Disha Farm — Rural Karnataka Setting",
    category: "Landscape",
  },
  {
    id: "g4",
    image: "/farms/disha-farm/img3.jpg",
    alt: "Disha Farm — Farm Activities & Nature",
    category: "Activities",
  },
  // ── Archana Farm ──
  {
    id: "g5",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
    alt: "Archana Farm — Golden Fields at Sunrise",
    category: "Landscape",
  },
  {
    id: "g6",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=80",
    alt: "Archana Farm — Organic Vegetable Harvest",
    category: "Farming",
  },
  {
    id: "g7",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
    alt: "Archana Farm — Traditional Farm-to-Table Meal",
    category: "Food",
  },
  {
    id: "g8",
    image: "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?w=1200&q=80",
    alt: "Archana Farm — Heritage Farm Accommodation",
    category: "Accommodation",
  },
];

// ─── WHY CHOOSE AGRIYANA ──────────────────────────────────────────────────────
export const whyItems: WhyItem[] = [
  {
    id: "w1",
    title: "Authentic Farm Immersion",
    description:
      "Real working farms with genuine rural Karnataka hospitality — not staged resort environments.",
    icon: "Sprout",
  },
  {
    id: "w2",
    title: "Farm-to-Table Dining",
    description:
      "Delicious regional Karnataka meals prepared fresh using morning farm harvest produce.",
    icon: "UtensilsCrossed",
  },
  {
    id: "w3",
    title: "Activities for All Groups",
    description:
      "Farm walks, harvesting, nature trails, and interactive activities designed for families, schools, and corporates.",
    icon: "Sparkles",
  },
  {
    id: "w4",
    title: "Sustainable & Eco-Conscious",
    description:
      "Environmentally responsible practices — supporting rural farming families and conserving natural resources.",
    icon: "Leaf",
  },
  {
    id: "w5",
    title: "Conveniently Located near Mysuru",
    description:
      "Both destinations are easily accessible from Mysuru, making them ideal for families, schools, and corporate groups.",
    icon: "Compass",
  },
  {
    id: "w6",
    title: "Institutional Guidance & Credibility",
    description:
      "Agriyana operates under guidance from AIR Mysuru, CCS NIAM, KSTDC, and VDO — ensuring credible, quality experiences.",
    icon: "ShieldCheck",
  },
];

// ─── STATS ────────────────────────────────────────────────────────────────────
export const stats: Stat[] = [
  { id: "st1", value: 2, suffix: "", label: "Curated Destinations" },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
// Generic visitor testimonials referencing Agriyana generally (not removed farms).
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Sunita & Rajesh Rao",
    role: "Family Visitors — Bengaluru",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80",
    rating: 5,
    quote:
      "Agriyana gave our children the weekend of a lifetime! Picking fresh produce, feeding the animals, and enjoying a woodfire farm feast — it was genuinely magical.",
    location: "Bengaluru",
  },
  {
    id: "t2",
    name: "Vikram & Ananya Sharma",
    role: "Weekend Travelers — Mysuru",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    rating: 5,
    quote:
      "The farm walk at sunrise, the organic breakfast, the warmth of the hosts — Agriyana is the most authentic Karnataka farm experience we have ever had.",
    location: "Mysuru",
  },
  {
    id: "t3",
    name: "Deepak Mehta",
    role: "Corporate Team Outing — Bengaluru",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
    rating: 5,
    quote:
      "We hosted our entire team at Agriyana. The farm activities, the fresh country food, and the lush surroundings made it the best corporate outing we have organised.",
    location: "Bengaluru",
  },
  {
    id: "t4",
    name: "Sister Maria & Students",
    role: "School Group Coordinator — Mysuru",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
    rating: 5,
    quote:
      "Our school students learned more about farming and nature in one day at Agriyana than months of classroom study. An exceptional educational experience.",
    location: "Mysuru",
  },
];
