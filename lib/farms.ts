import { Farm } from "@/types";

// ─── ACTIVE AGRIYANA TOURISM DESTINATIONS ────────────────────────────────────
// There are exactly TWO active destinations.
// Priority 1: Disha Farm  (primary / featured)
// Priority 2: Archana Farm (signature / secondary)
// ─────────────────────────────────────────────────────────────────────────────

export const FARMS: Farm[] = [
  // ── 1. DISHA FARM ─ PRIMARY FEATURED DESTINATION ────────────────────────────
  {
    id: "f1",
    slug: "disha-farm",
    name: "Disha Farm",
    tagline: "Karnataka's Premier Agri-Tourism Destination",
    identity: "Primary Destination",
    description: "Disha Farm is Agriyana's flagship agri-tourism destination — an immersive rural experience connecting visitors with authentic farm life, nature, and Karnataka's rich agricultural heritage.",
    longDescription: "Disha Farm invites you into the heart of Karnataka's agricultural soul. Nestled in the lush countryside near Mysuru, this award-worthy destination offers visitors a genuine connection with farm life — from guided farm walks and seasonal harvesting activities to traditional woodfire meals and peaceful nature trails. Disha Farm is the cornerstone of Agriyana's mission to promote sustainable, educational, and experiential agri-tourism that benefits both visitors and local farming communities.",
    coverImage: "/farms/disha-farm/cover.jpg",
    coverImageAlt: "Lush farm landscape at Disha Farm — Karnataka's premier agri-tourism destination",
    galleryImages: [
      { src: "/farms/disha-farm/cover.jpg", alt: "Disha Farm — Natural Farm Landscape", category: "Landscape" },
      { src: "/farms/disha-farm/img1.jpg",  alt: "Disha Farm — Green Fields & Nature", category: "Farming" },
      { src: "/farms/disha-farm/img2.jpg",  alt: "Disha Farm — Rural Farm Setting",    category: "Landscape" },
      { src: "/farms/disha-farm/img3.jpg",  alt: "Disha Farm — Farm Life Activities",  category: "Activities" },
    ],
    accentColor: "#2d6138",
    accentColorLight: "#edf7ef",
    location: {
      address: "Disha Farm, Mysuru District, Karnataka",
      district: "Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "Near Mysuru",
      distanceFromBengaluru: "~165 km via Mysuru Expressway",
      travelTime: "Contact for exact directions",
      parking: "On-farm parking available",
    },
    activities: [
      { id: "act-d1", name: "Farm Walk & Tour",       icon: "Compass",    description: "Guided walk through the working farm — crops, plants, and agricultural practices." },
      { id: "act-d2", name: "Seasonal Harvesting",    icon: "Sprout",     description: "Hands-on harvesting of seasonal farm produce with local farmers." },
      { id: "act-d3", name: "Nature Trail",            icon: "Footprints", description: "Peaceful trail through the natural farm landscape and greenery." },
      { id: "act-d4", name: "Traditional Farm Meal",  icon: "Utensils",   description: "Authentic Karnataka farm meal prepared with fresh, locally grown produce." },
      { id: "act-d5", name: "Animal Interaction",     icon: "Heart",      description: "Meet and interact with farm animals in their natural environment." },
      { id: "act-d6", name: "Farm Photography",       icon: "Camera",     description: "Capture the beauty of rural Karnataka through guided photography walks." },
    ],
    packages: [
      {
        id: "pkg-disha-day",
        name: "Day Visit Experience",
        price: "Contact for Pricing",
        priceNote: "Please enquire for current rates",
        description: "Full-day immersive farm experience — guided farm walk, harvesting, traditional meal, and nature trail.",
        includes: [
          "Welcome Refreshments",
          "Guided Farm Walk & Tour",
          "Seasonal Harvesting Activity",
          "Traditional Farm Meal",
          "Nature Trail",
          "Farm Photography",
        ],
      },
      {
        id: "pkg-disha-group",
        name: "Group & Educational Visit",
        price: "Contact for Pricing",
        priceNote: "Special rates for schools, colleges & corporates",
        description: "Customised group visits for schools, colleges, and corporate teams with dedicated guides.",
        includes: [
          "Dedicated Farm Guide",
          "Educational Farm Tour",
          "Group Harvesting Activities",
          "Traditional Meal Arrangements",
          "Custom Programme Design",
        ],
        highlight: true,
        badge: "Most Booked",
      },
    ],
    amenities: [
      { icon: "Leaf",    label: "Working Farm" },
      { icon: "Utensils", label: "Farm Dining" },
      { icon: "Car",     label: "Parking Available" },
      { icon: "Users",   label: "Group Friendly" },
      { icon: "Camera",  label: "Photography Walks" },
      { icon: "Shield",  label: "Guided Experiences" },
    ],
    daySchedule: [
      { time: "09:00 AM", title: "Arrival & Welcome", description: "Warm farm welcome with refreshments and orientation." },
      { time: "10:00 AM", title: "Guided Farm Walk",  description: "Explore the working farm — crops, plants, and agricultural practices." },
      { time: "12:00 PM", title: "Harvesting Session", description: "Hands-on seasonal harvesting with local farmers." },
      { time: "01:00 PM", title: "Traditional Farm Meal", description: "Authentic Karnataka meal prepared with fresh farm produce." },
      { time: "03:00 PM", title: "Nature Trail & Activities", description: "Peaceful farm nature trail and interactive activities." },
      { time: "05:00 PM", title: "High Tea & Departure", description: "Farewell refreshments and memorable send-off." },
    ],
    reviews: [
      { id: "rev-d1", name: "School Group, Mysuru", rating: 5, date: "2026", comment: "An incredible educational experience for our students. Disha Farm brought textbooks to life!", visitType: "Educational Tour" },
      { id: "rev-d2", name: "Family Visitor",       rating: 5, date: "2026", comment: "The most authentic farm experience we have had. Our children are still talking about it!", visitType: "Family Day Visit" },
    ],
    nearbyAttractions: [
      { name: "Mysore Palace",       distance: "Near Mysuru", type: "Heritage Site" },
      { name: "Chamundi Hill Temple", distance: "Near Mysuru", type: "Pilgrimage" },
      { name: "Brindavan Gardens",   distance: "Near Mysuru", type: "Tourist Spot" },
    ],
    faqs: [
      { question: "How do I book a visit to Disha Farm?",   answer: "Contact us via phone or email to enquire about availability and schedule your visit." },
      { question: "Is Disha Farm suitable for school trips?", answer: "Yes! Disha Farm is an ideal educational destination for school and college groups. We customise programmes for all age groups." },
      { question: "What should I bring for the visit?",     answer: "Comfortable footwear, sunscreen, a hat, and a camera. We provide all farm activity equipment." },
    ],
    stats: [
      { value: "Priority 1", label: "Featured Destination" },
      { value: "Mysuru",     label: "Location" },
    ],
    isOpen: true,
    openingHours: "Contact for timings",
    contact: {
      phone:    "+91 99450 51194",
      email:    "agriyana25@gmail.com",
      whatsapp: "+919945051194",
    },
  },

  // ── 2. ARCHANA FARM ─ SIGNATURE SECOND DESTINATION ──────────────────────────
  {
    id: "f2",
    slug: "archana-farm",
    name: "Archana Farm",
    tagline: "Agriyana's Signature Agri-Tourism Experience",
    identity: "Signature Destination",
    description: "Archana Farm is Agriyana's signature destination — a premium eco-sanctuary blending authentic rural Karnataka hospitality with immersive organic farming experiences.",
    longDescription: "Archana Farm stands as Agriyana's signature destination — a serene eco-sanctuary designed for those seeking a deep connection with nature and authentic farm life. Nestled amidst rolling green hills and lush orchards near Mysuru, Archana Farm offers guided orchard tours, farm-to-table dining prepared with the morning harvest, traditional craft workshops, and tranquil farm stays. Every visit is a story of rural Karnataka told through food, soil, and sunshine.",
    coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=85",
    coverImageAlt: "Panoramic golden farm fields at Archana Farm near Mysuru",
    galleryImages: [
      { src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80", alt: "Archana Farm — Golden Fields at Sunrise",    category: "Landscape" },
      { src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=80", alt: "Archana Farm — Organic Vegetable Harvest",   category: "Farming" },
      { src: "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?w=1200&q=80", alt: "Archana Farm — Heritage Farm Cottage",       category: "Accommodation" },
      { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80", alt: "Archana Farm — Traditional Organic Farm Meal", category: "Food" },
    ],
    accentColor: "#3d7d4a",
    accentColorLight: "#edf7ef",
    location: {
      address: "Archana Farm Estate, Mysuru District, Karnataka",
      district: "Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "Near Mysuru",
      distanceFromBengaluru: "~165 km via Mysuru Expressway",
      travelTime: "Contact for exact directions",
      parking: "On-farm parking available",
    },
    activities: [
      { id: "act-a1", name: "Orchard Walk & Tour",    icon: "Compass",  description: "Guided walk through organic fruit orchards, crop fields, and spice gardens." },
      { id: "act-a2", name: "Organic Farming",        icon: "Leaf",     description: "Hands-on sowing, composting, and organic farming techniques." },
      { id: "act-a3", name: "Animal Feeding",         icon: "Heart",    description: "Interact warmly with farm animals — cows, calves, and poultry." },
      { id: "act-a4", name: "Traditional Farm Meal",  icon: "Utensils", description: "Authentic Karnataka banana-leaf feast prepared over a wood fire." },
      { id: "act-a5", name: "Pottery Workshop",       icon: "Palette",  description: "Traditional clay-craft pottery session with village artisans." },
      { id: "act-a6", name: "Campfire & Stargazing",  icon: "Flame",    description: "Warm evening fireside gathering under clear Karnataka night skies." },
    ],
    packages: [
      {
        id: "pkg-arch-day",
        name: "Day Visit Experience",
        price: "Contact for Pricing",
        priceNote: "Please enquire for current rates",
        description: "Full-day farm experience — guided orchard walk, farm activities, organic lunch, and high tea.",
        includes: [
          "Welcome Drink & Farm Snacks",
          "Guided Orchard Walk",
          "Organic Farming Activity",
          "Traditional Banana-Leaf Lunch",
          "High Tea & Departure Snacks",
        ],
      },
      {
        id: "pkg-arch-stay",
        name: "Farm Stay Experience",
        price: "Contact for Pricing",
        priceNote: "Please enquire for overnight rates",
        description: "Overnight eco-farm stay with all meals, campfire, and morning farm walk.",
        includes: [
          "Eco-Farm Accommodation",
          "All Meals Included",
          "Evening Campfire",
          "Morning Farm Walk",
          "Complimentary Farm Produce",
        ],
        highlight: true,
        badge: "Signature Stay",
      },
    ],
    amenities: [
      { icon: "Leaf",     label: "Organic Orchard" },
      { icon: "Utensils", label: "Farm Dining" },
      { icon: "Car",      label: "Free Parking" },
      { icon: "Flame",    label: "Campfire Area" },
      { icon: "Wifi",     label: "Wi-Fi" },
      { icon: "Shield",   label: "Guided Experiences" },
    ],
    daySchedule: [
      { time: "09:00 AM", title: "Arrival & Traditional Welcome", description: "Fresh tender coconut welcome and farm orientation." },
      { time: "10:00 AM", title: "Guided Orchard Walk",           description: "Explore organic fruit orchards, crop fields, and spice gardens." },
      { time: "11:30 AM", title: "Farm Activities",               description: "Organic farming, animal feeding, and interactive farm work." },
      { time: "01:00 PM", title: "Banana-Leaf Farm Feast",        description: "Wholesome, woodfire-cooked authentic Karnataka meal." },
      { time: "03:00 PM", title: "Village Games & Relaxation",    description: "Traditional village games and peaceful farm relaxation." },
      { time: "04:30 PM", title: "High Tea & Farewell",           description: "Fresh farm snacks and herbal tea before departure." },
    ],
    reviews: [
      { id: "rev-a1", name: "Sunil & Radhika, Bengaluru", rating: 5, date: "2026", comment: "Archana Farm is pure magic. The food, the greenery, the warmth — absolutely unforgettable!", visitType: "Family Day Visit" },
      { id: "rev-a2", name: "Corporate Group, Mysuru",    rating: 5, date: "2026", comment: "A wonderful team outing. The organic lunch alone was worth the entire trip!", visitType: "Corporate Outing" },
    ],
    nearbyAttractions: [
      { name: "Mysore Palace",              distance: "Near Mysuru",  type: "Heritage Site" },
      { name: "Nanjangud Srikanteshwara Temple", distance: "Near Mysuru", type: "Historic Temple" },
      { name: "KRS Dam & Brindavan Gardens", distance: "Near Mysuru", type: "Tourist Spot" },
    ],
    faqs: [
      { question: "Do I need to book in advance for Archana Farm?",  answer: "Yes, advance booking is recommended to ensure availability and prepare your personalised farm experience." },
      { question: "Is Archana Farm suitable for overnight stays?", answer: "Yes! We offer immersive overnight farm stay experiences. Please contact us for availability and rates." },
    ],
    stats: [
      { value: "Priority 2", label: "Signature Destination" },
      { value: "Mysuru",     label: "Location" },
    ],
    isOpen: true,
    openingHours: "Contact for timings",
    contact: {
      phone:    "+91 99450 51194",
      email:    "agriyana25@gmail.com",
      whatsapp: "+919945051194",
    },
  },
];

export function getFarmBySlug(slug: string): Farm | undefined {
  return FARMS.find((f) => f.slug === slug);
}
