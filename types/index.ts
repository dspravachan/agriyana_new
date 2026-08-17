// ─── Core Data Types ───────────────────────────────────────────────────────────

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  tag?: string;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  duration: string;
  capacity: string;
  price: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  category: string;
}

export interface Achievement {
  id: string;
  value: string;
  label: string;
  icon: string;
}

export interface WhyItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
  location: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  image: string;
  imageAlt: string;
  bio?: string;
  email?: string;
  mobile?: string;
}

export interface EventHighlight {
  title: string;
  description: string;
  titleKannada?: string;
}

export interface EventAttraction {
  title: string;
  titleKannada?: string;
  description?: string;
}

export interface AgriyanaEvent {
  id: string;
  slug: string;
  name: string;
  nameKannada: string;
  subtitle: string;
  subtitleKannada: string;
  tagline: string;
  taglineKannada: string;
  organizers: string[];
  organizersKannada: string;
  date: string; // YYYY-MM-DD
  formattedDate: string;
  formattedDateKannada: string;
  time: string;
  timeKannada: string;
  venue: {
    name: string;
    nameKannada: string;
    address: string;
    fullAddress: string;
    fullAddressKannada: string;
    mapUrl: string;
  };
  registrationFee: {
    amount: number;
    formatted: string;
    formattedKannada: string;
    note: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    website: string;
  };
  posterImage: string;
  posterImageEn?: string;
  posterAlt: string;
  posterAltEn?: string;
  specialties: EventHighlight[];
  attractions: EventAttraction[];
  circleSlogans: { en: string; kn: string }[];
  isFeatured: boolean;
}


// ─── Agri Tourism Types ────────────────────────────────────────────────────────

export interface FarmActivity {
  id: string;
  name: string;
  icon: string;
  description: string;
  duration?: string;
}

export interface FarmPackage {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  includes: string[];
  highlight?: boolean;
  badge?: string;
}

export interface FarmAmenity {
  icon: string;
  label: string;
}

export interface FarmScheduleItem {
  time: string;
  title: string;
  description: string;
}

export interface FarmReview {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  visitType: string;
}

export interface NearbyAttraction {
  name: string;
  distance: string;
  type: string;
}

export interface Farm {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  identity: string;
  description: string;
  longDescription: string;
  coverImage: string;
  coverImageAlt: string;
  galleryImages: { src: string; alt: string; category: string }[];
  accentColor: string;
  accentColorLight: string;
  location: {
    address: string;
    district: string;
    state: string;
    mapEmbed: string;
    distanceFromMysuru: string;
    distanceFromBengaluru: string;
    travelTime: string;
    parking: string;
  };
  activities: FarmActivity[];
  packages: FarmPackage[];
  amenities: FarmAmenity[];
  daySchedule: FarmScheduleItem[];
  reviews: FarmReview[];
  nearbyAttractions: NearbyAttraction[];
  faqs: { question: string; answer: string }[];
  stats: { value: string; label: string }[];
  isOpen: boolean;
  openingHours: string;
  contact: { phone: string; email: string; whatsapp: string };
}

// ─── Booking Types ─────────────────────────────────────────────────────────────

export interface BookingState {
  farmSlug: string | null;
  packageId: string | null;
  date: string | null;
  adults: number;
  children: number;
  name: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export type BookingStep = "farm" | "package" | "date" | "guests" | "info" | "confirmation";
