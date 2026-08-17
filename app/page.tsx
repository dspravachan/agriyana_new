import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import UpcomingEventSection from "@/components/sections/UpcomingEventSection";
import FeaturedDestinationsSection from "@/components/sections/FeaturedDestinationsSection";
import ActivitiesSection from "@/components/sections/ActivitiesSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import TeamSection from "@/components/sections/TeamSection";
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
    { "@type": "TouristAttraction", name: "Disha Farm — Primary Agri Tourism Destination" },
    { "@type": "TouristAttraction", name: "Archana Farm — Signature Agri Tourism Destination" },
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
      <UpcomingEventSection />
      <FeaturedDestinationsSection />
      <ActivitiesSection />
      <WhyChooseSection />
      <TeamSection />
      <StatisticsSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <CtaSection />
      <StickyBookButton />
    </>
  );
}
