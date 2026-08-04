import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Car,
  Star,
  CheckCircle2,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Phone,
  Mail,
  ChevronRight
} from "lucide-react";
import { FARMS, getFarmBySlug } from "@/lib/farms";
import StickyBookButton from "@/components/ui/StickyBookButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FARMS.map((farm) => ({ slug: farm.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const farm = getFarmBySlug(slug);

  if (!farm) return { title: "Farm Not Found" };

  return {
    title: `${farm.name} — ${farm.tagline} | Agriyana Agri Tourism`,
    description: farm.description,
    openGraph: {
      title: `${farm.name} — ${farm.identity}`,
      description: farm.description,
      images: [{ url: farm.coverImage }],
    },
  };
}

export default async function FarmPage({ params }: Props) {
  const { slug } = await params;
  const farm = getFarmBySlug(slug);

  if (!farm) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["TouristAttraction", "LodgingBusiness"],
    name: farm.name,
    description: farm.description,
    image: farm.coverImage,
    address: {
      "@type": "PostalAddress",
      streetAddress: farm.location.address,
      addressLocality: farm.location.district,
      addressRegion: farm.location.state,
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── 1. HERO BANNER ────────────────────────────────────────────────── */}
      <section className="relative w-full h-[75vh] min-h-[500px] flex items-end overflow-hidden bg-black">
        <Image
          src={farm.coverImage}
          alt={farm.coverImageAlt}
          fill
          priority
          className="object-cover object-center opacity-85"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

        <div className="relative z-10 container-site pb-16 pt-32 text-white">
          <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#9dcea8] mb-3">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/farms" className="hover:underline">Destinations</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{farm.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: farm.accentColor }}
            >
              {farm.identity}
            </span>
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold text-white">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              4.9 (120+ reviews)
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-white mb-3">
            {farm.name}
          </h1>
          <p className="text-white/85 text-lg sm:text-xl font-light max-w-2xl leading-relaxed mb-8">
            {farm.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={`/book?farm=${farm.slug}`}
              className="btn btn-terra text-sm font-bold uppercase tracking-wider py-3.5 px-8 shadow-xl"
            >
              <Calendar className="w-4 h-4 mr-1" />
              Book Your Visit Now
            </Link>
            <a
              href="#pricing"
              className="btn bg-white/15 hover:bg-white/25 text-white backdrop-blur-md text-sm font-semibold py-3.5 px-6"
            >
              View Packages & Rates
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. FARM STORY & QUICK FACTS ─────────────────────────────────── */}
      <section className="section-padding bg-[#fefcf7]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Story */}
            <div className="lg:col-span-2">
              <span className="section-label mb-3">The Farm Narrative</span>
              <h2 className="display-heading mb-6">
                Discover {farm.name}
              </h2>
              <p className="text-[#374151] text-base leading-relaxed mb-6 font-light">
                {farm.longDescription}
              </p>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-[#f0e8d8]">
                {farm.stats.map((s) => (
                  <div key={s.label} className="p-4 rounded-2xl bg-white border border-[#f0e8d8]">
                    <div className="stat-num text-3xl font-bold mb-1">{s.value}</div>
                    <div className="text-xs text-[#6b7280] font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Info Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#f0e8d8] shadow-lg space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#122214]">
                Location & Accessibility
              </h3>

              <div className="space-y-4 text-sm text-[#374151]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#2d6138] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#122214]">Address</strong>
                    <span>{farm.location.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#2d6138] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#122214]">Distances</strong>
                    <span>From Mysuru: {farm.location.distanceFromMysuru}</span>
                    <br />
                    <span>From Bengaluru: {farm.location.distanceFromBengaluru}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-[#2d6138] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#122214]">Parking & Facilities</strong>
                    <span>{farm.location.parking}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#f0e8d8] space-y-2">
                <Link
                  href={`/book?farm=${farm.slug}`}
                  className="btn btn-terra w-full text-center text-xs font-bold uppercase tracking-wider py-3"
                >
                  Reserve Experience
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. PHOTO GALLERY ─────────────────────────────────────────────── */}
      <section className="section-padding bg-[#f4f7ed]">
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-label mb-3">Visual Showcase</span>
            <h2 className="display-heading mb-4">
              Life at {farm.name}
            </h2>
            <p className="text-[#6b7280] text-sm">
              Explore authentic moments captured at our farm sanctuary.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {farm.galleryImages.map((img, i) => (
              <div
                key={img.src + i}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden group shadow-md"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-semibold">{img.alt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. ACTIVITIES AT THIS FARM ──────────────────────────────────── */}
      <section className="section-padding bg-[#fefcf7]">
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-label mb-3">Curated Activities</span>
            <h2 className="display-heading mb-4">
              Things To Do at {farm.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {farm.activities.map((act) => (
              <div
                key={act.id}
                className="bg-white p-6 rounded-2xl border border-[#f0e8d8] shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow"
              >
                <span className="text-4xl p-3 rounded-2xl bg-[#edf7ef] shrink-0">
                  {act.emoji}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#122214] mb-1">
                    {act.name}
                  </h3>
                  <p className="text-[#6b7280] text-sm leading-relaxed">
                    {act.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. PRICING & PACKAGES ────────────────────────────────────────── */}
      <section id="pricing" className="section-padding bg-[#122214] text-white">
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-3 inline-block">
              Transparent Pricing
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white mb-4">
              Experience Packages & Rates
            </h2>
            <p className="text-white/70 text-sm">
              All packages include organic farm dining, guided walks, and activity access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {farm.packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative bg-white/5 border ${
                  pkg.highlight ? "border-[#9dcea8] bg-white/10 scale-105 shadow-2xl" : "border-white/15"
                } rounded-3xl p-8 flex flex-col justify-between`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#b35e1a] text-white shadow-md">
                    {pkg.badge}
                  </span>
                )}

                <div>
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-white/70 text-xs leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  <div className="mb-6 pb-6 border-b border-white/15">
                    <span className="text-4xl font-extrabold text-[#9dcea8]">
                      {pkg.price}
                    </span>
                    {pkg.priceNote && (
                      <span className="block text-xs text-white/60 mt-1">
                        {pkg.priceNote}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-2 text-xs text-white/90">
                        <CheckCircle2 className="w-4 h-4 text-[#9dcea8] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/book?farm=${farm.slug}&package=${pkg.id}`}
                  className={`btn text-xs uppercase tracking-wider font-bold py-3.5 w-full text-center ${
                    pkg.highlight ? "btn-terra" : "btn-white"
                  }`}
                >
                  Select Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. DAY SCHEDULE & AMENITIES ──────────────────────────────────── */}
      <section className="section-padding bg-[#fefcf7]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Day Schedule */}
            <div>
              <span className="section-label mb-3">Day Visit Itinerary</span>
              <h2 className="display-heading mb-6">
                A Day at {farm.name}
              </h2>
              <div className="space-y-6">
                {farm.daySchedule.map((item, idx) => (
                  <div key={item.time} className="flex items-start gap-4">
                    <span className="px-3 py-1 rounded-xl bg-[#edf7ef] text-[#2d6138] text-xs font-bold shrink-0">
                      {item.time}
                    </span>
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#122214]">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#6b7280] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities Grid */}
            <div>
              <span className="section-label mb-3">Farm Amenities</span>
              <h2 className="display-heading mb-6">
                Guest Facilities
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {farm.amenities.map((am) => (
                  <div
                    key={am.label}
                    className="p-5 rounded-2xl bg-white border border-[#f0e8d8] flex items-center gap-3"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#2d6138]" />
                    <span className="text-sm font-semibold text-[#122214]">
                      {am.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Nearby Attractions */}
              <div className="mt-8 p-6 rounded-2xl bg-[#edf7ef] border border-[#9dcea8]">
                <h4 className="font-serif text-lg font-bold text-[#122214] mb-3">
                  Nearby Attractions
                </h4>
                <div className="space-y-2 text-xs text-[#374151]">
                  {farm.nearbyAttractions.map((att) => (
                    <div key={att.name} className="flex justify-between font-medium">
                      <span>{att.name} ({att.type})</span>
                      <strong className="text-[#2d6138]">{att.distance}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. INTERACTIVE MAP EMBED ────────────────────────────────────── */}
      <section className="section-padding bg-[#f4f7ed]">
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="section-label mb-3">Interactive Location</span>
            <h2 className="display-heading mb-2">Find {farm.name}</h2>
            <p className="text-xs text-[#6b7280]">
              {farm.location.address}
            </p>
          </div>

          <div className="w-full h-96 rounded-3xl overflow-hidden shadow-xl border border-[#e5e0d5]">
            <iframe
              src={farm.location.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${farm.name} Map Location`}
            />
          </div>
        </div>
      </section>

      {/* ── 8. REVIEWS & BOOKING CTA ────────────────────────────────────── */}
      <section className="section-padding bg-[#fefcf7]">
        <div className="container-site text-center max-w-3xl">
          <span className="section-label mb-3">Guest Experiences</span>
          <h2 className="display-heading mb-8">What Visitors Say</h2>

          <div className="space-y-6 mb-12">
            {farm.reviews.map((rev) => (
              <blockquote
                key={rev.id}
                className="p-8 rounded-3xl bg-white border border-[#f0e8d8] shadow-md text-left"
              >
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="font-serif text-lg text-[#122214] italic mb-4">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <div className="text-xs text-[#6b7280]">
                  <strong className="text-[#122214]">{rev.name}</strong> • {rev.visitType} ({rev.date})
                </div>
              </blockquote>
            ))}
          </div>

          <div className="p-10 rounded-3xl gradient-terra text-white text-center shadow-2xl">
            <h3 className="font-serif text-3xl sm:text-4xl font-normal mb-4 text-white">
              Ready to Visit {farm.name}?
            </h3>
            <p className="text-white/85 text-sm max-w-xl mx-auto mb-8">
              Book your day visit or farm stay experience today. Limited daily guest entries for maximum serenity.
            </p>
            <Link
              href={`/book?farm=${farm.slug}`}
              className="btn bg-white text-[#122214] hover:bg-[#fbf7ee] text-sm font-bold uppercase tracking-wider py-4 px-10 shadow-lg"
            >
              Book Your Visit Now
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <StickyBookButton farmSlug={farm.slug} farmName={farm.name} />
    </>
  );
}
