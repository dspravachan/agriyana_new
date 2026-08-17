import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Globe,
  Ticket,
  Sparkles,
  ArrowLeft,
  Share2,
  Download,
  ExternalLink,
  Compass,
  CheckCircle2,
  UtensilsCrossed,
  Music,
  Wheat,
} from "lucide-react";
import { EVENTS, getEventBySlug } from "@/lib/events";
import { SITE_NAME, SITE_URL } from "@/constants";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return EVENTS.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const event = getEventBySlug(resolvedParams.slug);

  if (!event) {
    return {
      title: `Event Not Found — ${SITE_NAME}`,
    };
  }

  return {
    title: `${event.nameKannada} (${event.name}) — Agriyana Tourism Event`,
    description: `${event.nameKannada} (${event.name}) hosted by ${event.organizers.join(
      " & "
    )} on ${event.formattedDate} at ${event.venue.name}. Fee: ${event.registrationFee.formatted}. Contact: ${event.contact.phoneDisplay}`,
    alternates: {
      canonical: `${SITE_URL}/events/${event.slug}/`,
    },
    openGraph: {
      title: `${event.nameKannada} (${event.name}) — Agriyana`,
      description: event.taglineKannada,
      images: [{ url: `${SITE_URL}${event.posterImage}` }],
    },
  };
}

export default async function DedicatedEventPage({ params }: EventPageProps) {
  const resolvedParams = await params;
  const event = getEventBySlug(resolvedParams.slug);

  if (!event) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${event.nameKannada} (${event.name})`,
    description: `${event.subtitleKannada} — ${event.taglineKannada}`,
    startDate: `${event.date}T11:00:00+05:30`,
    endDate: `${event.date}T17:00:00+05:30`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.venue.address,
        addressLocality: "Mysuru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    image: [`${SITE_URL}${event.posterImage}`],
    offers: {
      "@type": "Offer",
      price: event.registrationFee.amount,
      priceCurrency: "INR",
      url: `${SITE_URL}/events/${event.slug}/`,
      availability: "https://schema.org/InStock",
    },
    organizer: {
      "@type": "Organization",
      name: "Agriyana Tourism",
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#faf9f5] pt-24 pb-20">
        {/* Header Breadcrumb */}
        <div className="container-site mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#2d6138] hover:text-[#1c3e24] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home Page
          </Link>
        </div>

        <div className="container-site">
          {/* Main Hero Container */}
          <div className="rounded-3xl bg-white border border-[#e0e8d9] shadow-xl overflow-hidden mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Poster Column */}
              <div className="lg:col-span-5 bg-[#0d1f0e] p-6 sm:p-8 flex flex-col justify-center items-center">
                <div className="relative w-full aspect-[1/1.42] max-w-md rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
                  <Image
                    src={event.posterImage}
                    alt={event.posterAlt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                    quality={95}
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  <a
                    href={event.posterImage}
                    download="Agriyana-Nati-Habba-2026-Poster.jpeg"
                    className="btn btn-secondary text-xs font-semibold py-2 px-4"
                  >
                    <Download className="w-4 h-4" /> Download Official Poster
                  </a>
                </div>
              </div>

              {/* Details Column */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#122414] text-[#9dcea8] text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
                    <Wheat className="w-3.5 h-3.5 text-[#f0bc60]" />
                    <span>Upcoming Event</span>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-widest text-[#2d6138] mb-1">
                    {event.organizersKannada}
                  </p>

                  <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#112313] leading-tight mb-2">
                    {event.nameKannada}
                  </h1>

                  <p className="text-xl font-serif font-bold text-[#2d6138] mb-3">
                    {event.name} — {event.subtitleKannada}
                  </p>

                  <div className="p-4 rounded-2xl bg-[#f4f8f1] border border-[#d8e7d2] text-sm text-[#374151] italic mb-6">
                    &ldquo;{event.taglineKannada}&rdquo;
                  </div>

                  {/* Fact Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {/* Date */}
                    <div className="p-4 rounded-2xl bg-[#fafcf8] border border-[#e2ebd9] flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b7280]">
                          Date / ದಿನಾಂಕ
                        </span>
                        <p className="text-sm font-bold text-[#112313]">
                          {event.formattedDateKannada}
                        </p>
                        <p className="text-xs text-[#6b7280]">{event.formattedDate}</p>
                      </div>
                    </div>

                    {/* Time */}
                    <div className="p-4 rounded-2xl bg-[#fafcf8] border border-[#e2ebd9] flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b7280]">
                          Time / ಸಮಯ
                        </span>
                        <p className="text-sm font-bold text-[#112313]">{event.timeKannada}</p>
                        <p className="text-xs text-[#6b7280]">{event.time}</p>
                      </div>
                    </div>

                    {/* Venue */}
                    <div className="p-4 rounded-2xl bg-[#fafcf8] border border-[#e2ebd9] flex items-start gap-3 sm:col-span-2">
                      <div className="p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b7280]">
                          Venue / ಸ್ಥಳ
                        </span>
                        <p className="text-sm font-bold text-[#112313] mb-1">
                          {event.venue.fullAddressKannada}
                        </p>
                        <a
                          href={event.venue.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#2d6138] hover:underline font-semibold"
                        >
                          <Compass className="w-3.5 h-3.5" /> View Google Maps Location
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* Fee */}
                    <div className="p-4 rounded-2xl bg-[#fdf8ef] border border-[#f5e4c6] flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-[#f8ebd3] text-[#b36b00] shrink-0">
                        <Ticket className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8a5608]">
                          Fee / ಶುಲ್ಕ
                        </span>
                        <p className="text-base font-extrabold text-[#965600]">
                          {event.registrationFee.formattedKannada}
                        </p>
                        <p className="text-[11px] text-[#8a5608]">{event.registrationFee.note}</p>
                      </div>
                    </div>

                    {/* Contact */}
                    <div className="p-4 rounded-2xl bg-[#fafcf8] border border-[#e2ebd9] flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b7280]">
                          Contact / ಸಂಪರ್ಕಿಸಿ
                        </span>
                        <a
                          href={`tel:${event.contact.phone}`}
                          className="text-sm font-bold text-[#2d6138] hover:underline block"
                        >
                          {event.contact.phoneDisplay}
                        </a>
                        <a
                          href={`https://${event.contact.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#6b7280] hover:underline flex items-center gap-1 mt-0.5"
                        >
                          <Globe className="w-3 h-3 text-[#2d6138]" /> {event.contact.website}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call to action */}
                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href={`tel:${event.contact.phone}`}
                    className="btn btn-primary flex-1 py-4 text-center text-xs uppercase tracking-wider font-bold shadow-lg"
                  >
                    <Phone className="w-4 h-4" /> Call to Register ({event.contact.phoneDisplay})
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Content Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Specialties Card */}
            <div className="p-8 rounded-3xl bg-white border border-[#e2ebd9] shadow-md">
              <h3 className="font-serif text-xl font-bold text-[#112313] mb-5 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#2d6138]" />
                ನಾಟಿ ಹಬ್ಬದ ವಿಶೇಷತೆಗಳು (Event Specialties)
              </h3>
              <div className="space-y-4">
                {event.specialties.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#fafcf8] border border-[#e5ebd9] space-y-1"
                  >
                    <h4 className="font-bold text-sm text-[#112313] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2d6138] shrink-0" />
                      {item.titleKannada} — {item.title}
                    </h4>
                    <p className="text-xs text-[#4b5563] pl-6 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Attractions Card */}
            <div className="p-8 rounded-3xl bg-white border border-[#e2ebd9] shadow-md flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#112313] mb-5 flex items-center gap-2">
                  <UtensilsCrossed className="w-5 h-5 text-[#d4820a]" />
                  ವಿಶೇಷ ಆಕರ್ಷಣೆಗಳು (Special Attractions)
                </h3>
                <div className="space-y-4 mb-6">
                  {event.attractions.map((att, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee4d2] flex items-start gap-3"
                    >
                      <div className="p-2.5 rounded-xl bg-[#f8f2e6] text-[#d4820a] shrink-0">
                        {idx === 0 && <Compass className="w-5 h-5 text-[#2d6138]" />}
                        {idx === 1 && <Music className="w-5 h-5 text-[#2d6138]" />}
                        {idx === 2 && <UtensilsCrossed className="w-5 h-5 text-[#d4820a]" />}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#112313]">
                          {att.titleKannada} ({att.title})
                        </h4>
                        <p className="text-xs text-[#6b7280] leading-relaxed mt-0.5">
                          {att.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slogans Footer */}
              <div className="p-4 rounded-2xl bg-[#122414] text-white text-center">
                <p className="text-xs font-bold text-[#f0bc60] tracking-wider uppercase mb-1">
                  Our Community Slogan
                </p>
                <p className="text-sm font-serif font-bold text-white">
                  {event.circleSlogans.map((s) => s.kn).join(" • ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
