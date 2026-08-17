import type {
  GalleryItem,
  Achievement,
  WhyItem,
  Stat,
  Testimonial,
  TeamMember,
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
    image: "/farms/archana-farm/cover.jpg",
    alt: "Archana Farm — Visitor Group with Agriyana Banner",
    category: "Landscape",
  },
  {
    id: "g6",
    image: "/farms/archana-farm/img1.jpg",
    alt: "Archana Farm — Official Farm Tour Sign Board & Visitors",
    category: "Farming",
  },
  {
    id: "g7",
    image: "/farms/archana-farm/img2.jpg",
    alt: "Archana Farm — Guided Farm Walk & Tree Canopy Tour",
    category: "Activities",
  },
  {
    id: "g8",
    image: "/farms/archana-farm/img3.jpg",
    alt: "Archana Farm — Organic Black Pepper Plantation Tour",
    category: "Farming",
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

// ─── TEAM MEMBERS ─────────────────────────────────────────────────────────────
export const teamMembers: TeamMember[] = [
  {
    id: "tm-1",
    name: "Mr. Naveen R. S.",
    designation: "Managing Director",
    image: "/members/naveen-r-s.jpg",
    imageAlt: "Mr. Naveen R. S. - Managing Director, Agriyana Tourism",
    bio: "Pioneering agri-tourism vision, leading strategic partnerships, and guiding Agriyana's mission to connect urban visitors with authentic rural experiences.",
    email: "info@agriyana.com",
    mobile: "+91 88847 64464",
  },
  {
    id: "tm-2",
    name: "Mr. Harsha D. N.",
    designation: "Chief Executive Officer (CEO)",
    image: "/members/harsha-d-n.jpeg",
    imageAlt: "Mr. Harsha D. N. - Chief Executive Officer (CEO), Agriyana Tourism",
    bio: "Driving operational growth, business development, and sustainable farm tourism model implementation across Karnataka destinations.",
    email: "agriyana25@gmail.com",
    mobile: "+91 99450 51194",
  },
  {
    id: "tm-3",
    name: "Ms. Pooja M. S.",
    designation: "Chief Technology Officer (CTO)",
    image: "/members/pooja-m-s.jpeg",
    imageAlt: "Ms. Pooja M. S. - Chief Technology Officer (CTO), Agriyana Tourism",
    bio: "Leading Agriyana's digital initiatives, web platform architecture, and technological innovations to streamline farm bookings and guest experiences.",
  },
  {
    id: "tm-4",
    name: "Ms. Archana C. S.",
    designation: "Operations Manager",
    image: "/members/archana-c-s.jpeg",
    imageAlt: "Ms. Archana C. S. - Operations Manager, Agriyana Tourism",
    bio: "Overseeing day-to-day farm visit logistics, visitor engagement, guest hospitality, and partner farm quality standards.",
  },
];

