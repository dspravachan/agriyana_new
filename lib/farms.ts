import { Farm } from "@/types";

export const FARMS: Farm[] = [
  {
    id: "f1",
    slug: "archana-farm",
    name: "Archana Farm",
    tagline: "Our Flagship Agri Tourism Sanctuary",
    identity: "Flagship Destination",
    description: "The crown jewel of Agriyana. A sprawling 50-acre master-planned eco-sanctuary offering curated luxury farm stays, organic dining, and complete immersion into rural tranquility.",
    longDescription: "Archana Farm stands as Agriyana's flagship destination—a serene 50-acre haven designed for discerning travelers seeking harmony with nature. Nestled amidst rolling green hills and lush orchards, Archana Farm seamlessly blends traditional Karnataka rural hospitality with modern comfort. Guests enjoy guided orchard tours, farm-to-table gourmet dining prepared with morning harvest, traditional pottery workshops, and tranquil evenings by the open campfire.",
    coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=85",
    coverImageAlt: "Panoramic view of Archana Farm golden wheat fields at sunset",
    galleryImages: [
      { src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80", alt: "Golden fields at Archana Farm", category: "Landscape" },
      { src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=80", alt: "Organic vegetables", category: "Farming" },
      { src: "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?w=1200&q=80", alt: "Heritage luxury cottage", category: "Accommodation" },
      { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80", alt: "Traditional organic meal spread", category: "Food" }
    ],
    accentColor: "#2d6138",
    accentColorLight: "#edf7ef",
    location: {
      address: "Archana Estates, Kadakola, Mysuru-Ooty Highway",
      district: "Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "18 km (25 mins drive)",
      distanceFromBengaluru: "165 km (3 hours drive via Mysuru Expressway)",
      travelTime: "25 mins from Mysuru Junction",
      parking: "Ample covered vehicle parking available for 50+ cars and buses"
    },
    activities: [
      { id: "act-1", name: "Tractor Ride", emoji: "🚜", description: "Scenic ride around the 50-acre estate." },
      { id: "act-2", name: "Fruit Picking", emoji: "🍎", description: "Pick fresh seasonal mangoes, guavas & chikoo directly from trees." },
      { id: "act-3", name: "Animal Feeding", emoji: "🐄", description: "Interact with friendly cows, calves, and backyard poultry." },
      { id: "act-4", name: "Organic Farming", emoji: "🌱", description: "Hands-on sowing & compost making with master farmers." },
      { id: "act-5", name: "Traditional Lunch", emoji: "🍲", description: "Authentic Karnataka banana leaf feast prepared over woodfire." },
      { id: "act-6", name: "Campfire & Stargazing", emoji: "🔥", description: "Warm evening fireside acoustic tunes and clear night skies." }
    ],
    packages: [
      {
        id: "pkg-arch-day",
        name: "Day Visit Experience",
        price: "₹1,299",
        priceNote: "per adult (₹799 for kids 5-12)",
        description: "Full day immersive farm experience including welcome drink, guided tour, activities & organic lunch feast.",
        includes: ["Welcome Drink & Snacks", "Guided 50-acre Farm Walk", "Tractor Ride & Animal Feeding", "Traditional Woodfire Lunch", "High Tea & Evening Snacks"]
      },
      {
        id: "pkg-arch-stay",
        name: "Heritage Farm Stay",
        price: "₹4,999",
        priceNote: "per room / night (2 guests)",
        description: "Stay in our eco-luxury terracotta cottages with modern amenities, private veranda, and all meals included.",
        includes: ["Luxury Farm Villa Stay", "All Meals (Breakfast, Lunch, Dinner)", "Campfire & Stargazing Session", "Morning Bird Watching Hike", "Complimentary Fruit Basket"],
        highlight: true,
        badge: "Most Popular"
      },
      {
        id: "pkg-arch-family",
        name: "Family Weekend Escape",
        price: "₹8,999",
        priceNote: "for 2 adults + 2 children (2D / 1N)",
        description: "The ultimate family bonding weekend with kids activities, pottery workshop, and private cottage stay.",
        includes: ["Family Villa Cottage", "Pottery & Clay Art Session", "Private Barbecue Dinner", "Organic Farming Kit for Kids", "All Gourmet Meals"]
      }
    ],
    amenities: [
      { icon: "Wifi", label: "High-Speed Wi-Fi" },
      { icon: "Utensils", label: "Organic Restaurant" },
      { icon: "Car", label: "Free Private Parking" },
      { icon: "Coffee", label: "All-Day Tea/Coffee Bar" },
      { icon: "Sun", label: "Solar Powered" },
      { icon: "Shield", label: "24/7 Security" }
    ],
    daySchedule: [
      { time: "09:00 AM", title: "Arrival & Traditional Welcome", description: "Fresh tender coconut drink and warm hospitality." },
      { time: "10:00 AM", title: "Guided Orchard Walk", description: "Explore 50 acres of organic fruit orchards, crops, and spice gardens." },
      { time: "11:30 AM", title: "Interactive Farm Activities", description: "Tractor ride, fruit picking, and animal feeding." },
      { time: "01:00 PM", title: "Traditional Banana Leaf Feast", description: "Wholesome, woodfire-cooked authentic Karnataka meal." },
      { time: "03:00 PM", title: "Relaxation & Village Games", description: "Hammock resting, Gilli Danda, Lagori, and bullock cart rides." },
      { time: "04:30 PM", title: "High Tea & Departure", description: "Fresh snacks, herbal tea, and organic return gift hampers." }
    ],
    reviews: [
      { id: "rev-1", name: "Sunil & Radhika Rao", rating: 5, date: "July 2026", comment: "Archana Farm exceeded every expectation. The food was divine, and our kids loved feeding the cows!", visitType: "Family Stay" },
      { id: "rev-2", name: "Dr. Ananya Hegde", rating: 5, date: "June 2026", comment: "The peaceful atmosphere and eco-luxury villas make this the finest farm stay near Mysuru.", visitType: "Weekend Getaway" }
    ],
    nearbyAttractions: [
      { name: "Mysore Palace", distance: "18 km", type: "Heritage Site" },
      { name: "Chamundi Hill Temple", distance: "22 km", type: "Pilgrimage" },
      { name: "Nanjangud Srikanteshwara Temple", distance: "12 km", type: "Historic Temple" }
    ],
    faqs: [
      { question: "Is prior booking mandatory for Archana Farm?", answer: "Yes, we limit daily visitors to preserve tranquility. Please book at least 24 hours in advance." },
      { question: "Are pets allowed at Archana Farm?", answer: "Yes! We are pet-friendly. Please inform us during booking." }
    ],
    stats: [
      { value: "50", label: "Acres Organic Land" },
      { value: "4.9★", label: "Guest Rating" },
      { value: "15k+", label: "Happy Guests" }
    ],
    isOpen: true,
    openingHours: "08:30 AM – 06:30 PM (Day Visits) | 24 Hours (Stays)",
    contact: { phone: "+91 98450 12345", email: "archana@agriyana.in", whatsapp: "+91 98450 12345" }
  },
  {
    id: "f2",
    slug: "giridhama",
    name: "Giridhama",
    tagline: "Your Serene Countryside Escape",
    identity: "Countryside Escape",
    description: "Perched along rolling hills and green pastures, Giridhama offers fresh mountain air, picturesque valleys, and rustic cottage stays away from urban rush.",
    longDescription: "Giridhama is a serene countryside haven nestled against gentle hills. Famed for its breathtaking sunrise views, misty mornings, and wide open green pastures, it provides an authentic retreat into nature. Guests can wander through herbal gardens, learn about permaculture, enjoy hill-view treks, and relax in handcrafted wooden chalets.",
    coverImage: "/farms/giridhama/cover.jpg",
    coverImageAlt: "Scenic view of Giridhama countryside hill retreat",
    galleryImages: [
      { src: "/farms/giridhama/cover.jpg", alt: "Giridhama Hill Landscape", category: "Landscape" },
      { src: "/farms/giridhama/img1.jpg", alt: "Countryside Morning View", category: "Landscape" },
      { src: "/farms/giridhama/img2.jpg", alt: "Farm Greens & Fields", category: "Farming" },
      { src: "/farms/giridhama/img3.jpg", alt: "Giridhama Estate View", category: "Accommodation" }
    ],
    accentColor: "#556b2f",
    accentColorLight: "#f4f7ed",
    location: {
      address: "Giridhama Foothills, Chamundi Hills South, Mysuru Rural",
      district: "Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "22 km (30 mins drive)",
      distanceFromBengaluru: "155 km (2.5 hours drive)",
      travelTime: "30 mins from Mysuru city center",
      parking: "Dedicated hill-view parking area"
    },
    activities: [
      { id: "act-g1", name: "Sunrise Nature Walk", emoji: "🌅", description: "Guided morning trek along hill ridges." },
      { id: "act-g2", name: "Organic Farming", emoji: "🌱", description: "Learn permaculture & natural composting." },
      { id: "act-g3", name: "Campfire & Acoustic Music", emoji: "🎸", description: "Evening bonfires under starlit hills." },
      { id: "act-g4", name: "Village Games", emoji: "🎯", description: "Traditional outdoor games for families." },
      { id: "act-g5", name: "Photography Walks", emoji: "📷", description: "Capture scenic landscape and flora." }
    ],
    packages: [
      {
        id: "pkg-giri-day",
        name: "Countryside Day Outing",
        price: "₹1,199",
        priceNote: "per adult",
        description: "Full day hill farm experience with morning walk, farm meal, activities and sunset tea.",
        includes: ["Welcome Herbal Drinks", "Hill Ridge Trek", "Organic Farm Meal", "Tractor & Village Games", "Evening Sunset Tea"]
      },
      {
        id: "pkg-giri-stay",
        name: "Hill-View Cottage Stay",
        price: "₹4,200",
        priceNote: "per night (2 guests)",
        description: "Rustic eco-chalet overlooking the valley with private balcony.",
        includes: ["Valley View Chalet Stay", "All Homemade Meals", "Campfire & Stargazing", "Guided Morning Trek"],
        highlight: true,
        badge: "Scenic Escape"
      }
    ],
    amenities: [
      { icon: "Compass", label: "Trekking Trails" },
      { icon: "Utensils", label: "Hilltop Dining" },
      { icon: "Flame", label: "Campfire Pit" },
      { icon: "Wifi", label: "Free Wi-Fi" }
    ],
    daySchedule: [
      { time: "08:30 AM", title: "Hill Arrival & Herbal Tea", description: "Refreshing welcome tea made with garden mint and lemon grass." },
      { time: "09:30 AM", title: "Sunrise Ridge Trek", description: "Mild trek offering panoramic views of Mysuru valley." },
      { time: "01:00 PM", title: "Organic Countryside Feast", description: "Hearty traditional meal served on eco-friendly brassware." },
      { time: "04:30 PM", title: "Sunset Tea & Departure", description: "Hot filter coffee and crisp evening fritters." }
    ],
    reviews: [
      { id: "rev-g1", name: "Karthik & Sneha", rating: 5, date: "May 2026", comment: "The views from Giridhama are magical! Best morning trek ever.", visitType: "Couple Getaway" }
    ],
    nearbyAttractions: [
      { name: "Chamundi Betta", distance: "12 km", type: "Viewpoint & Temple" },
      { name: "Varuna Lake", distance: "15 km", type: "Water Sports" }
    ],
    faqs: [
      { question: "Is Giridhama suitable for elderly guests?", answer: "Yes, the main farm area is flat and easily accessible. Treks are optional." }
    ],
    stats: [
      { value: "35", label: "Acres Hillside" },
      { value: "4.8★", label: "Visitor Rating" }
    ],
    isOpen: true,
    openingHours: "08:00 AM – 06:00 PM",
    contact: { phone: "+91 98450 67890", email: "giridhama@agriyana.in", whatsapp: "+91 98450 67890" }
  },
  {
    id: "f3",
    slug: "cauvery-farm",
    name: "Cauvery Farm",
    tagline: "Tranquil Riverside Experience",
    identity: "Riverside Experience",
    description: "Situated on the banks of the sacred Cauvery River. Enjoy river walks, sugarcane harvesting, angling, and peaceful waterside cottage stays.",
    longDescription: "Cauvery Farm brings you to the edge of Karnataka's life-giving river. Surrounded by swaying sugarcane fields and coconut groves, this retreat focuses on water-inspired relaxation and fertile soil agriculture. Guests can partake in coracle rides, riverside picnics, sugarcane juice extraction, and fishing.",
    coverImage: "/farms/cauvery-farm/cover.jpg",
    coverImageAlt: "Riverfront view at Cauvery Farm",
    galleryImages: [
      { src: "/farms/cauvery-farm/cover.jpg", alt: "Cauvery Riverside Landscape", category: "Landscape" },
      { src: "/farms/cauvery-farm/img1.jpg", alt: "Lush Coconut & Sugarcane Groves", category: "Farming" },
      { src: "/farms/cauvery-farm/img2.jpg", alt: "Riverside Farm Cottage", category: "Accommodation" }
    ],
    accentColor: "#1e6091",
    accentColorLight: "#eaf4fb",
    location: {
      address: "Cauvery Riverbanks, Srirangapatna Road, Mandya District",
      district: "Mandya / Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "25 km (35 mins drive)",
      distanceFromBengaluru: "125 km (2 hours drive via Mysuru Expressway)",
      travelTime: "35 mins from Mysuru",
      parking: "Shaded riverbank parking space"
    },
    activities: [
      { id: "act-c1", name: "Coracle Ride & River Walk", emoji: "🛶", description: "Glide across calm Cauvery waters." },
      { id: "act-c2", name: "Sugarcane Harvesting", emoji: "🎋", description: "Harvest & taste fresh sugarcane juice." },
      { id: "act-c3", name: "Catch & Release Angling", emoji: "🎣", description: "Peaceful riverbank fishing experience." },
      { id: "act-c4", name: "Coconut Grove Picnic", emoji: "🥥", description: "Relax under shade with fresh tender coconut." }
    ],
    packages: [
      {
        id: "pkg-cauv-day",
        name: "Riverside Day Retreat",
        price: "₹1,350",
        priceNote: "per guest",
        description: "Full day water & farm experience with coracle ride, sugarcane tasting, and riverscape lunch.",
        includes: ["Tender Coconut Welcome", "Coracle River Ride", "Sugarcane Juice Tasting", "Traditional Riverfront Lunch", "High Tea"]
      },
      {
        id: "pkg-cauv-stay",
        name: "Riverbank Villa Stay",
        price: "₹5,500",
        priceNote: "per night (2 guests)",
        description: "Luxurious villa facing the Cauvery river with private deck.",
        includes: ["River-facing Villa", "All Gourmet Meals", "Private Coracle Ride", "Sunset Barbecue"],
        highlight: true,
        badge: "Waterfront Luxury"
      }
    ],
    amenities: [
      { icon: "Waves", label: "Riverfront Access" },
      { icon: "Anchor", label: "Coracle Rides" },
      { icon: "Utensils", label: "Riverside Dining" },
      { icon: "Wifi", label: "Wi-Fi Access" }
    ],
    daySchedule: [
      { time: "09:00 AM", title: "Riverside Arrival", description: "Fresh tender coconut drink straight from the trees." },
      { time: "10:30 AM", title: "Coracle Ride & Angling", description: "Guided boat ride and calm angling along the bank." },
      { time: "01:00 PM", title: "Riverfront Feast", description: "Special local delicacies served with riverside views." },
      { time: "04:30 PM", title: "Fresh Sugarcane Juice & Farewell", description: "Crush your own sugarcane juice before departing." }
    ],
    reviews: [
      { id: "rev-c1", name: "Mahesh Kumar", rating: 5, date: "June 2026", comment: "Sitting by the river at Cauvery Farm was the most peaceful experience of my year.", visitType: "Family Trip" }
    ],
    nearbyAttractions: [
      { name: "Srirangapatna Fort", distance: "10 km", type: "Historical Monument" },
      { name: "Ranganathittu Bird Sanctuary", distance: "14 km", type: "Wildlife Sanctuary" }
    ],
    faqs: [
      { question: "Are life jackets provided for river activities?", answer: "Yes, certified safety vests are mandatory for all coracle rides." }
    ],
    stats: [
      { value: "1.2 km", label: "River Frontage" },
      { value: "4.9★", label: "Guest Satisfaction" }
    ],
    isOpen: true,
    openingHours: "08:30 AM – 06:00 PM",
    contact: { phone: "+91 98450 11223", email: "cauvery@agriyana.in", whatsapp: "+91 98450 11223" }
  },
  {
    id: "f4",
    slug: "hosachiguru",
    name: "Hosachiguru",
    tagline: "Sustainable Organic Living Destination",
    identity: "Sustainable Organic Living",
    description: "An eco-conscious living model. Experience zero-chemical farming, solar living, hydroponics, and inspiring workshops on sustainable living.",
    longDescription: "Hosachiguru represents the future of Indian eco-conscious farming. Designed as a living laboratory for sustainable agriculture, it features solar-powered infrastructure, rainwater harvesting reservoirs, vermicomposting units, and lush organic vegetable plots. Visitors learn how to cultivate green lifestyles and adopt sustainable habits at home.",
    coverImage: "/farms/hosachiguru/cover.jpg",
    coverImageAlt: "Hosachiguru organic sustainable farm landscape",
    galleryImages: [
      { src: "/farms/hosachiguru/cover.jpg", alt: "Hosachiguru Green House", category: "Farming" },
      { src: "/farms/hosachiguru/img1.jpg", alt: "Organic Crop Beds", category: "Farming" },
      { src: "/farms/hosachiguru/img2.jpg", alt: "Sustainable Eco Cottages", category: "Accommodation" }
    ],
    accentColor: "#386641",
    accentColorLight: "#f0f7f4",
    location: {
      address: "Hosachiguru Eco Park, Hunsur Road, Mysuru Outskirts",
      district: "Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "20 km (25 mins drive)",
      distanceFromBengaluru: "160 km (2.8 hours drive)",
      travelTime: "25 mins from Mysuru Junction",
      parking: "EV-charging enabled eco parking"
    },
    activities: [
      { id: "act-h1", name: "Organic Veggie Harvesting", emoji: "🥦", description: "Harvest salad greens to take home." },
      { id: "act-h2", name: "Composting & Soil Workshop", emoji: "🧪", description: "Learn indoor & farm vermicomposting." },
      { id: "act-h3", name: "Farm-to-Table Cooking Class", emoji: "🥗", description: "Cook raw vegan & traditional organic dishes." },
      { id: "act-h4", name: "Eco Living Tour", emoji: "☀️", description: "See solar power, drip irrigation & rainwater harvesting." }
    ],
    packages: [
      {
        id: "pkg-hosa-day",
        name: "Eco Explorer Day Pass",
        price: "₹1,250",
        priceNote: "per visitor",
        description: "Interactive day focused on organic techniques, farm harvesting, and farm-to-plate organic buffet.",
        includes: ["Organic Herbal Drink", "Farm Tech Tour", "Veggie Harvesting Session", "Organic Farm Buffet", "Take-home Microgreen Kit"]
      },
      {
        id: "pkg-hosa-stay",
        name: "Zero-Carbon Eco Villa",
        price: "₹4,500",
        priceNote: "per night (2 guests)",
        description: "Solar-powered mud-brick cottage stay with organic gourmet dining.",
        includes: ["Mud Architecture Villa", "100% Organic Meals", "Pottery & Farm Workshop", "Night Star Trail Walk"],
        highlight: true,
        badge: "Eco Champion"
      }
    ],
    amenities: [
      { icon: "Zap", label: "Solar Powered" },
      { icon: "BatteryCharging", label: "EV Charging" },
      { icon: "Utensils", label: "100% Organic Kitchen" },
      { icon: "BookOpen", label: "Eco Library" }
    ],
    daySchedule: [
      { time: "09:00 AM", title: "Eco Welcome & Orientation", description: "Fresh wheatgrass & ginger shot welcome." },
      { time: "10:00 AM", title: "Sustainable Tech Walk", description: "Tour of solar array, drip networks, and seed banks." },
      { time: "01:00 PM", title: "Farm-to-Plate Buffet", description: "Freshly harvested organic salad bar & local grain thali." },
      { time: "03:30 PM", title: "Harvesting & Take-Home Prep", description: "Pack your harvested veggies in eco-tote bags." }
    ],
    reviews: [
      { id: "rev-h1", name: "Pooja & Rohan", rating: 5, date: "July 2026", comment: "Hosachiguru inspired us to start our own balcony vegetable garden in Bengaluru!", visitType: "Educational Outing" }
    ],
    nearbyAttractions: [
      { name: "KRS Dam & Brindavan Gardens", distance: "16 km", type: "Tourist Monument" }
    ],
    faqs: [
      { question: "Can we buy organic saplings and seeds here?", answer: "Yes! Our certified organic nursery sells heirloom seeds and saplings." }
    ],
    stats: [
      { value: "100%", label: "Solar Energy" },
      { value: "0", label: "Chemical Pesticides" }
    ],
    isOpen: true,
    openingHours: "09:00 AM – 05:30 PM",
    contact: { phone: "+91 98450 33445", email: "hosachiguru@agriyana.in", whatsapp: "+91 98450 33445" }
  },
  {
    id: "f5",
    slug: "sandya-krishna",
    name: "Sandya Krishna",
    tagline: "Authentic Heritage Village Experience",
    identity: "Heritage Village Experience",
    description: "Step back in time to traditional Karnataka village life. Features antique terracotta homes, traditional pottery, bullock cart rides, and folklore performances.",
    longDescription: "Sandya Krishna is a celebration of Karnataka's rich agrarian heritage. Modeled as a living cultural village, it invites guests to reconnect with timeless rural traditions. Walk through cobbled courtyards, try your hand at traditional pottery on the wheel, enjoy bullock cart rides through mustard fields, and listen to evening folk music performance around brass oil lamps.",
    coverImage: "/farms/sandya-krishna/cover.jpg",
    coverImageAlt: "Heritage courtyard at Sandya Krishna village farm",
    galleryImages: [
      { src: "/farms/sandya-krishna/cover.jpg", alt: "Traditional Heritage Courtyard", category: "Accommodation" },
      { src: "/farms/sandya-krishna/img1.jpg", alt: "Village Fields & Bullock Cart", category: "Landscape" },
      { src: "/farms/sandya-krishna/img2.jpg", alt: "Pottery & Artisanal Crafts", category: "Farming" }
    ],
    accentColor: "#b35e1a",
    accentColorLight: "#fdf5eb",
    location: {
      address: "Sandya Krishna Heritage Enclave, Bannur Road, Mysuru",
      district: "Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "15 km (20 mins drive)",
      distanceFromBengaluru: "145 km (2.3 hours drive)",
      travelTime: "20 mins from Mysuru Railway Station",
      parking: "Traditional brick courtyard parking"
    },
    activities: [
      { id: "act-s1", name: "Pottery on the Wheel", emoji: "🏺", description: "Sculpt clay pots with artisan potters." },
      { id: "act-s2", name: "Bullock Cart Ride", emoji: "🐂", description: "Leisurly ride through traditional village pathways." },
      { id: "act-s3", name: "Village Folk Games", emoji: "🎲", description: "Play Chowka Bara, Pagade & Alaguli Mane." },
      { id: "act-s4", name: "Jaggery Making & Tasting", emoji: "🍯", description: "Watch traditional cane sugar boiling." }
    ],
    packages: [
      {
        id: "pkg-sand-day",
        name: "Heritage Culture Day Out",
        price: "₹1,150",
        priceNote: "per adult",
        description: "Full day immersion into village arts, traditional pottery, bullock cart rides, and heritage thali meal.",
        includes: ["Jaggery Water & Snacks", "Pottery Wheel Session", "Bullock Cart Village Tour", "Heritage Royal Thali", "Folk Performance"]
      },
      {
        id: "pkg-sand-stay",
        name: "Ancestral Haveli Stay",
        price: "₹4,800",
        priceNote: "per night (2 guests)",
        description: "Stay in 100-year restored terracotta tiled room with wooden pillars.",
        includes: ["Haveli Suite Stay", "All Traditional Meals", "Private Folk Art Demo", "Night Lamp Courtyard Dinner"],
        highlight: true,
        badge: "Cultural Heritage"
      }
    ],
    amenities: [
      { icon: "Crown", label: "Heritage Haveli" },
      { icon: "Music", label: "Folk Performances" },
      { icon: "Utensils", label: "Royal Heritage Dining" },
      { icon: "Wifi", label: "Courtyard Wi-Fi" }
    ],
    daySchedule: [
      { time: "09:30 AM", title: "Royal Village Welcome", description: "Traditional Welcome with Aarti and Bell Music." },
      { time: "10:30 AM", title: "Pottery & Craft Workshop", description: "Make your own mud souvenir on potter's wheel." },
      { time: "01:00 PM", title: "Heritage Royal Thali", description: "Multi-course authentic Mysuru royal feast." },
      { time: "04:30 PM", title: "Folk Music & Departure", description: "Dollu Kunitha drums and hot masala chai." }
    ],
    reviews: [
      { id: "rev-s1", name: "Vijay & Family", rating: 5, date: "June 2026", comment: "The pottery workshop and bullock cart ride took us right back to our childhood memories!", visitType: "Family Reunion" }
    ],
    nearbyAttractions: [
      { name: "Somnathpur Keshava Temple", distance: "20 km", type: "UNESCO Heritage Site" }
    ],
    faqs: [
      { question: "Can we take the pottery items we make at home?", answer: "Yes, all clay creations made during workshops are yours to keep!" }
    ],
    stats: [
      { value: "100+", label: "Year Old Heritage" },
      { value: "4.9★", label: "Culture Rating" }
    ],
    isOpen: true,
    openingHours: "09:00 AM – 06:00 PM",
    contact: { phone: "+91 98450 55667", email: "sandya@agriyana.in", whatsapp: "+91 98450 55667" }
  },
  {
    id: "f6",
    slug: "kotekere-farms",
    name: "Kotekere Farms",
    tagline: "Exciting Nature & Farm Adventure",
    identity: "Nature Adventure",
    description: "For adrenaline & nature lovers. Obstacle courses, nature trails, night camping tents, mud volleyball, and campfire thrills amidst dense green wilderness.",
    longDescription: "Kotekere Farms turns the rural landscape into an exhilarating playground. Set across rugged terrain with natural streams and lush fruit forests, Kotekere is designed for adventure seekers, corporate team outings, and youth groups. Activities range from mud games and ziplining to overnight tent camping under starry wilderness.",
    coverImage: "/farms/kotekere-farms/cover.jpg",
    coverImageAlt: "Wilderness adventure setting at Kotekere Farms",
    galleryImages: [
      { src: "/farms/kotekere-farms/cover.jpg", alt: "Wilderness Lake & Hills", category: "Landscape" },
      { src: "/farms/kotekere-farms/img1.jpg", alt: "Nature Trail & Forest", category: "Landscape" },
      { src: "/farms/kotekere-farms/img2.jpg", alt: "Adventure Ground Activities", category: "Experiences" },
      { src: "/farms/kotekere-farms/img3.jpg", alt: "Farm Fields", category: "Farming" },
      { src: "/farms/kotekere-farms/img5.jpg", alt: "Camping & Outdoor Area", category: "Accommodation" },
      { src: "/farms/kotekere-farms/img6.jpg", alt: "Natural Pond & Stream", category: "Landscape" },
      { src: "/farms/kotekere-farms/img7.jpg", alt: "Evening Campfire Zone", category: "Experiences" },
      { src: "/farms/kotekere-farms/img8.jpg", alt: "Farm Greens", category: "Farming" },
      { src: "/farms/kotekere-farms/img9.jpg", alt: "Scenic Hill Sunset", category: "Landscape" }
    ],
    accentColor: "#6b3600",
    accentColorLight: "#fdf5eb",
    location: {
      address: "Kotekere Adventure Reserve, HD Kote Road, Mysuru South",
      district: "Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "28 km (35 mins drive)",
      distanceFromBengaluru: "175 km (3 hours drive)",
      travelTime: "35 mins from Mysuru city",
      parking: "Open adventure ground parking"
    },
    activities: [
      { id: "act-k1", name: "Mud Kabaddi & Volleyball", emoji: "🏐", description: "High-energy mud arena games." },
      { id: "act-k2", name: "Night Tent Camping", emoji: "⛺", description: "Overnight wilderness camping with fire pit." },
      { id: "act-k3", name: "Rope Course & Zipline", emoji: "🧗", description: "Treetop adventure rope obstacles." },
      { id: "act-k4", name: "Stream Trekking", emoji: "🥾", description: "Guided natural stream & forest hike." }
    ],
    packages: [
      {
        id: "pkg-kote-day",
        name: "Adventure Day Pass",
        price: "₹1,400",
        priceNote: "per participant",
        description: "Full day access to mud games, rope courses, stream trekking, and heavy rustic buffet.",
        includes: ["Energy Drink & Breakfast", "All Rope & Mud Activities", "Stream Hike", "Rustic Farmer Buffet", "Evening High Tea"]
      },
      {
        id: "pkg-kote-camp",
        name: "Wilderness Tent Camp",
        price: "₹3,200",
        priceNote: "per person / night",
        description: "Starlight tent stay with campfire BBQ, acoustic guitar night, and morning trek.",
        includes: ["Waterproof Dome Tent", "Dinner BBQ & Campfire", "Night Trek", "Breakfast & High Tea"],
        highlight: true,
        badge: "Thrill Seekers"
      }
    ],
    amenities: [
      { icon: "Compass", label: "Adventure Trails" },
      { icon: "Flame", label: "Campfire BBQ" },
      { icon: "Shield", label: "Safety Gear & Instructors" },
      { icon: "ShowerHead", label: "Open-Air Showers" }
    ],
    daySchedule: [
      { time: "09:00 AM", title: "Arrival & Energy Briefing", description: "Safety instructions & welcome herbal punch." },
      { time: "10:00 AM", title: "Obstacle Course & Zipline", description: "Treetop rope activities supervised by certified trainers." },
      { time: "01:00 PM", title: "High-Protein Country Buffet", description: "Filling rustic meal cooked with wood fire." },
      { time: "02:30 PM", title: "Mud Arena Games & Stream Hike", description: "Fun mud volleyball matches followed by fresh stream wash." }
    ],
    reviews: [
      { id: "rev-k1", name: "Siddharth (Infosys Team)", rating: 5, date: "May 2026", comment: "Our corporate team had the absolute best outing! Mud volleyball was hilarious and energetic.", visitType: "Corporate Retreat" }
    ],
    nearbyAttractions: [
      { name: "Kabini Backwaters", distance: "35 km", type: "Wildlife Safari" }
    ],
    faqs: [
      { question: "Do we need to bring extra clothing for mud activities?", answer: "Yes! Please pack a change of clothes, towel, and comfortable sports shoes." }
    ],
    stats: [
      { value: "10+", label: "Adventure Activities" },
      { value: "4.8★", label: "Thrill Rating" }
    ],
    isOpen: true,
    openingHours: "08:00 AM – 06:00 PM (Day) | Overnight (Camping)",
    contact: { phone: "+91 98450 88990", email: "kotekere@agriyana.in", whatsapp: "+91 98450 88990" }
  },
  {
    id: "f7",
    slug: "divine-touch",
    name: "Divine Touch",
    tagline: "Nurturing Holistic Wellness Retreat",
    identity: "Wellness Retreat",
    description: "A sanctuary for soul and body. Ayurvedic herb gardens, sunrise yoga pavilions, detox organic cuisine, and silent meditation trails.",
    longDescription: "Divine Touch is designed for deep rejuvenation. Tucked into a silent aromatic landscape filled with neem, tulsi, and medicinal flora, this retreat combines holistic wellness with organic farming. Guests indulge in Ayurvedic therapies, sunrise yoga sessions on wooden decks, herbal tea tastings, and sound bath meditation.",
    coverImage: "/farms/divine-touch/cover.jpg",
    coverImageAlt: "Serene meditation deck at Divine Touch wellness farm",
    galleryImages: [
      { src: "/farms/divine-touch/cover.jpg", alt: "Zen Garden Deck", category: "Landscape" },
      { src: "/farms/divine-touch/img1.jpg", alt: "Ayurvedic Herbal Garden", category: "Farming" },
      { src: "/farms/divine-touch/img2.jpg", alt: "Wellness Cottage", category: "Accommodation" }
    ],
    accentColor: "#6a4c93",
    accentColorLight: "#f4effa",
    location: {
      address: "Divine Touch Wellness Sanctuary, Nanjangud Road, Mysuru",
      district: "Mysuru",
      state: "Karnataka",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124738.27042857022!2d76.57790895!3d12.2958104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      distanceFromMysuru: "16 km (22 mins drive)",
      distanceFromBengaluru: "160 km (2.7 hours drive)",
      travelTime: "22 mins from Mysuru Airport",
      parking: "Quiet shaded sanctuary parking"
    },
    activities: [
      { id: "act-d1", name: "Sunrise Yoga & Pranayama", emoji: "🧘‍♀️", description: "Guided morning yoga on wooden deck." },
      { id: "act-d2", name: "Ayurvedic Herb Garden Tour", emoji: "🌿", description: "Learn 50+ medicinal plants & herbs." },
      { id: "act-d3", name: "Sound Bath & Meditation", emoji: "🔔", description: "Deeply relaxing Tibetan bowl session." },
      { id: "act-d4", name: "Detox Organic Cooking", emoji: "🍲", description: "Learn Sattvic food preparation." }
    ],
    packages: [
      {
        id: "pkg-div-day",
        name: "Holistic Wellness Day Pass",
        price: "₹1,600",
        priceNote: "per guest",
        description: "Rejuvenating day featuring yoga, sound healing, herbal garden tour, and organic Sattvic thali.",
        includes: ["Herbal Detox Tea", "Sunrise Yoga Session", "Medicinal Plant Walk", "Sattvic Organic Meal", "Sound Bath Session"]
      },
      {
        id: "pkg-div-stay",
        name: "3-Day Detox & Mindful Retreat",
        price: "₹12,500",
        priceNote: "per person (3D / 2N)",
        description: "Transformative 3-day immersion with personal yoga master, custom Ayurvedic meals, and wellness consultations.",
        includes: ["Private Eco-Lodge Stay", "All Sattvic Meals & Teas", "Daily Yoga & Meditation", "Abhyanga Herbal Massage", "Herbal Take-home Hamper"],
        highlight: true,
        badge: "Rejuvenation Choice"
      }
    ],
    amenities: [
      { icon: "Sparkles", label: "Yoga Pavilion" },
      { icon: "Heart", label: "Ayurvedic Spa" },
      { icon: "Utensils", label: "Sattvic Organic Restaurant" },
      { icon: "VolumeX", label: "Silent Zone" }
    ],
    daySchedule: [
      { time: "07:30 AM", title: "Sunrise Yoga & Breathing", description: "Gentle stretch and pranayama amidst morning dew." },
      { time: "09:00 AM", title: "Herbal Detox Breakfast", description: "Fresh fruit bowls, ragi malt, and herbal infusions." },
      { time: "10:30 AM", title: "Medicinal Flora Exploration", description: "Interactive tour identifying natural remedy plants." },
      { time: "01:00 PM", title: "Mindful Sattvic Lunch", description: "Balanced, easy-to-digest organic vegetarian meal." },
      { time: "03:30 PM", title: "Sound Healing Session", description: "Relaxation with singing bowls before departure." }
    ],
    reviews: [
      { id: "rev-d1", name: "Nisha & Vikram", rating: 5, date: "July 2026", comment: "Divine Touch felt like a peaceful sanctuary. I left feeling completely recharged.", visitType: "Wellness Retreat" }
    ],
    nearbyAttractions: [
      { name: "Nanjangud Temple", distance: "10 km", type: "Spiritual Site" }
    ],
    faqs: [
      { question: "Is all food served vegetarian?", answer: "Yes, 100% pure Sattvic organic vegetarian meals are served." }
    ],
    stats: [
      { value: "50+", label: "Medicinal Plant Species" },
      { value: "5.0★", label: "Wellness Rating" }
    ],
    isOpen: true,
    openingHours: "07:00 AM – 06:00 PM",
    contact: { phone: "+91 98450 44556", email: "divinetouch@agriyana.in", whatsapp: "+91 98450 44556" }
  }
];

export function getFarmBySlug(slug: string): Farm | undefined {
  return FARMS.find((f) => f.slug === slug);
}
