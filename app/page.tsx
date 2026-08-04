import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedDestinationsSection from "@/components/sections/FeaturedDestinationsSection";
import ActivitiesSection from "@/components/sections/ActivitiesSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import StatisticsSection from "@/components/sections/StatisticsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import GallerySection from "@/components/sections/GallerySection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";
import StickyBookButton from "@/components/ui/StickyBookButton";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/constants";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Premium Agri Tourism Destinations & Farm Stays in Karnataka`,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  includesAttraction: [
    { "@type": "TouristAttraction", name: "Archana Farm — Flagship Destination" },
    { "@type": "TouristAttraction", name: "Giridhama — Countryside Escape" },
    { "@type": "TouristAttraction", name: "Cauvery Farm — Riverside Experience" },
    { "@type": "TouristAttraction", name: "Hosachiguru — Sustainable Organic Living" },
    { "@type": "TouristAttraction", name: "Sandya Krishna — Heritage Village Experience" },
    { "@type": "TouristAttraction", name: "Kotekere Farms — Nature Adventure" },
    { "@type": "TouristAttraction", name: "Divine Touch — Wellness Retreat" }
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mysuru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroSection />
      <FeaturedDestinationsSection />
      <ActivitiesSection />
      <WhyChooseSection />
      <StatisticsSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <CtaSection />
      <StickyBookButton />
    </>
  );
}
