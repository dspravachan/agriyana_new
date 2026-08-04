import type {
  GalleryItem,
  Achievement,
  WhyItem,
  Stat,
  Testimonial,
} from "@/types";

export const achievements: Achievement[] = [
  { id: "a1", value: "7+", label: "Unique Farm Destinations", icon: "MapPin" },
  { id: "a2", value: "500+", label: "Acres Organic Farmland", icon: "Trees" },
  { id: "a3", value: "25k+", label: "Happy Farm Guests", icon: "Users" },
  { id: "a4", value: "4.9★", label: "Average Guest Rating", icon: "Star" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    image: "/farms/kotekere-farms/cover.jpg",
    alt: "Kotekere Wilderness Lake & Hills",
    category: "Landscape",
  },
  {
    id: "g2",
    image: "/farms/giridhama/img1.jpg",
    alt: "Giridhama Countryside Hill View",
    category: "Landscape",
  },
  {
    id: "g3",
    image: "/farms/cauvery-farm/cover.jpg",
    alt: "Cauvery Riverfront Promenade",
    category: "Nature",
  },
  {
    id: "g4",
    image: "/farms/sandya-krishna/cover.jpg",
    alt: "Sandya Krishna Heritage Courtyard",
    category: "Accommodation",
  },
  {
    id: "g5",
    image: "/farms/hosachiguru/img1.jpg",
    alt: "Hosachiguru Organic Vegetable Fields",
    category: "Farming",
  },
  {
    id: "g6",
    image: "/farms/divine-touch/cover.jpg",
    alt: "Divine Touch Wellness Meditation Deck",
    category: "Nature",
  },
  {
    id: "g7",
    image: "/farms/kotekere-farms/img2.jpg",
    alt: "Nature Trail & Adventure Arena",
    category: "Activities",
  },
  {
    id: "g8",
    image: "/farms/giridhama/cover.jpg",
    alt: "Giridhama Sunset Hill View",
    category: "Sunset",
  },
  {
    id: "g9",
    image: "/farms/sandya-krishna/img2.jpg",
    alt: "Traditional Pottery Wheel Workshop",
    category: "Activities",
  },
  {
    id: "g10",
    image: "/farms/cauvery-farm/img2.jpg",
    alt: "Riverside Cottage Deck",
    category: "Accommodation",
  },
  {
    id: "g11",
    image: "/farms/kotekere-farms/img7.jpg",
    alt: "Evening Fireside Campfire Stargazing",
    category: "Activities",
  },
  {
    id: "g12",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    alt: "Fresh Organic Farm Meal Spread",
    category: "Food",
  },
];

export const whyItems: WhyItem[] = [
  {
    id: "w1",
    title: "Authentic Farm Immersion",
    description:
      "Real working organic farms with genuine rural hospitality—not staged resort setups.",
    icon: "Sprout",
  },
  {
    id: "w2",
    title: "Farm-to-Table Gourmet Dining",
    description:
      "Enjoy delicious regional Karnataka thalis prepared fresh daily using morning harvest.",
    icon: "UtensilsCrossed",
  },
  {
    id: "w3",
    title: "Curated Activities for All Ages",
    description:
      "Tractor rides, fruit picking, coracle boats, pottery, and mud games designed for families, kids, and teams.",
    icon: "Sparkles",
  },
  {
    id: "w4",
    title: "100% Sustainable & Eco-Conscious",
    description:
      "Solar power, zero plastic, rainwater harvesting, and support for rural farming families.",
    icon: "Leaf",
  },
  {
    id: "w5",
    title: "Prime Location near Mysuru",
    description:
      "All our farms are located within 15–35 minutes of Mysuru city and easily reachable from Bengaluru.",
    icon: "Compass",
  },
  {
    id: "w6",
    title: "Aman-Inspired Premium Luxury",
    description:
      "Tastefully designed eco-cottages blending traditional architecture with modern comfort.",
    icon: "ShieldCheck",
  },
];

export const stats: Stat[] = [
  { id: "st1", value: 7, suffix: "", label: "Curated Destinations" },
  { id: "st2", value: 500, suffix: "+", label: "Acres Organic Land" },
  { id: "st3", value: 25000, suffix: "+", label: "Happy Visitors" },
  { id: "st4", value: 4, suffix: ".9★", label: "Average Guest Rating" },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Sunita & Rajesh Rao",
    role: "Family Visitor — Bengaluru",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80",
    rating: 5,
    quote:
      "Archana Farm gave our children the weekend of a lifetime! From picking fresh guavas to riding the tractor, it felt like an authentic luxury eco-retreat.",
    location: "Bengaluru",
  },
  {
    id: "t2",
    name: "Vikram & Ananya Sharma",
    role: "Weekend Travelers — Mumbai",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    rating: 5,
    quote:
      "Giridhama's hilltop views at sunrise are breathtaking. The food was so fresh and wholesome—we booked our next stay before even leaving!",
    location: "Mumbai",
  },
  {
    id: "t3",
    name: "Deepak Mehta",
    role: "VP HR — Tech Corporate Outing",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
    rating: 5,
    quote:
      "We hosted 45 team members at Kotekere Farms. Mud volleyball and stream trekking broke all workplace stress. Outstanding organization!",
    location: "Bengaluru",
  },
  {
    id: "t4",
    name: "Sister Maria & Staff",
    role: "School Group Coordinator",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
    rating: 5,
    quote:
      "Hosachiguru's educational tour taught our students more about soil health and organic farming in one morning than months in a classroom.",
    location: "Mysuru",
  },
];
