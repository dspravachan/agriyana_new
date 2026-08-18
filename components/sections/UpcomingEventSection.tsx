"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Ticket,
  Sparkles,
  Wheat,
  ArrowRight,
  ZoomIn,
  Compass,
  UtensilsCrossed,
  Music,
} from "lucide-react";
import { getUpcomingEvents } from "@/lib/events";
import EventModal from "@/components/ui/EventModal";
import { AgriyanaEvent } from "@/types";

export default function UpcomingEventSection() {
  const upcomingEvents = getUpcomingEvents();
  const [selectedEvent, setSelectedEvent] = useState<AgriyanaEvent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [posterLang, setPosterLang] = useState<"en" | "kn">("en");

  // Requirement 9: If no upcoming events (date passed), don't display section
  if (!upcomingEvents || upcomingEvents.length === 0) {
    return null;
  }

  const featuredEvent = upcomingEvents[0]; // Primary upcoming event (Nati Habba)

  const handleOpenModal = (event: AgriyanaEvent) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const activePoster =
    posterLang === "en"
      ? featuredEvent.posterImageEn || featuredEvent.posterImage
      : featuredEvent.posterImage;

  const activePosterAlt =
    posterLang === "en"
      ? featuredEvent.posterAltEn || featuredEvent.posterAlt
      : featuredEvent.posterAlt;

  return (
    <section
      id="upcoming-events"
      aria-label="Agriyana Upcoming Events"
      className="section-padding relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #f7f9f4 0%, #edf4e8 50%, #faf8f2 100%)",
      }}
    >
      {/* Decorative background grid and ambient lighting */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #2d6138 1.5px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className="absolute top-10 left-10 w-96 h-96 pointer-events-none opacity-[0.08] rounded-full blur-3xl"
        style={{ background: "#2d6138" }}
      />
      <div
        className="absolute bottom-10 right-10 w-96 h-96 pointer-events-none opacity-[0.06] rounded-full blur-3xl"
        style={{ background: "#d4820a" }}
      />

      <div className="container-site relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          {/* Requirement 8: Appropriate "Upcoming Event" label */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#122414] text-[#9dcea8] text-xs font-bold tracking-wider uppercase border border-white/10 shadow-sm mb-4">
            <Wheat className="w-4 h-4 text-[#f0bc60]" />
            <span>Upcoming Event</span>
            <span className="text-white/40">•</span>
            <span className="text-[#f0bc60]">ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮ</span>
          </div>

          <h2 className="display-heading mt-2 mb-4">
            Join Us For <span className="font-serif italic text-[#2d6138]">{featuredEvent.name}</span>
            <br />
            <span className="text-xl sm:text-2xl font-sans font-semibold text-[#374151]">
              ({featuredEvent.nameKannada} — {featuredEvent.subtitle})
            </span>
          </h2>

          <p className="text-[#4b5563] text-base leading-relaxed max-w-2xl mx-auto font-light">
            Celebrate Karnataka&apos;s rich agricultural heritage, traditional paddy transplantation,
            folk music, and authentic rural feast at {featuredEvent.venue.name}.
          </p>
        </motion.div>

        {/* Feature Event Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-5xl mx-auto rounded-3xl bg-white border border-[#dce6d5] shadow-xl overflow-hidden"
          style={{
            boxShadow: "0 12px 40px -10px rgba(18, 36, 20, 0.1)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left Column: Official Poster Image with Language Switcher */}
            <div className="lg:col-span-5 relative bg-[#0d1f0e] p-3.5 sm:p-6 flex flex-col justify-center items-center group">
              {/* Language Switcher Bar for Poster */}
              <div className="w-full flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 mb-3 bg-black/40 backdrop-blur-md p-2 rounded-xl border border-white/15 text-xs font-semibold text-white z-20">
                <span className="text-white/80 pl-1 text-[11px] uppercase tracking-wider font-medium">Poster Language:</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setPosterLang("en")}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      posterLang === "en"
                        ? "bg-[#2d6138] text-white shadow-md border border-white/20"
                        : "text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setPosterLang("kn")}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      posterLang === "kn"
                        ? "bg-[#2d6138] text-white shadow-md border border-white/20"
                        : "text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    ಕನ್ನಡ
                  </button>
                </div>
              </div>

              {/* Poster Card - Using object-contain so NO text is cropped */}
              <div
                onClick={() => handleOpenModal(featuredEvent)}
                className="relative w-full aspect-[1/1.38] max-w-xs sm:max-w-sm rounded-2xl overflow-hidden shadow-2xl cursor-pointer border-2 border-white/20 transition-all duration-500 group-hover:scale-[1.01] bg-[#071208] flex items-center justify-center p-1"
                role="button"
                tabIndex={0}
                aria-label={`View official ${posterLang === "en" ? "English" : "Kannada"} poster and details for ${featuredEvent.name}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleOpenModal(featuredEvent);
                }}
              >
                <Image
                  src={activePoster}
                  alt={activePosterAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-contain transition-transform duration-700 group-hover:scale-105"
                  quality={95}
                />

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 sm:p-4 text-center pointer-events-none">
                  <span className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold bg-white text-[#0d1f0e] shadow-lg group-hover:bg-[#2d6138] group-hover:text-white transition-all">
                    <ZoomIn className="w-4 h-4 text-[#2d6138] group-hover:text-white" />
                    Click to View Full Poster &amp; Details
                  </span>
                </div>
              </div>

              <p className="text-white/70 text-[11px] sm:text-xs mt-3 font-medium text-center">
                Official Event Poster ({posterLang === "en" ? "English Version" : "Kannada Original"}) • Click image to expand
              </p>
            </div>

            {/* Right Column: Key Details & Fast Registration */}
            <div className="lg:col-span-7 p-4 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5 sm:space-y-6">
              {/* Event Header Info */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-[#eef5eb] text-[#2d6138] border border-[#cde0c7]">
                    {featuredEvent.organizersKannada}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-3xl font-extrabold text-[#112313] leading-tight mb-1.5 sm:mb-2">
                  {featuredEvent.nameKannada}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#2d6138] mb-2 sm:mb-3">
                  {featuredEvent.subtitleKannada} ({featuredEvent.subtitle})
                </p>
                <p className="text-xs text-[#4b5563] bg-[#f7f9f3] p-2.5 sm:p-3 rounded-xl border border-[#e2ebd9] italic">
                  &ldquo;{featuredEvent.taglineKannada}&rdquo;
                </p>
              </div>

              {/* Requirement 5: Accurate extracted details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {/* Date */}
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#fdfcf7] border border-[#e5ebd9] flex items-start gap-2.5 sm:gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b7280]">
                      Date / ದಿನಾಂಕ
                    </span>
                    <p className="text-xs font-bold text-[#112313] leading-snug">
                      {featuredEvent.formattedDateKannada}
                    </p>
                    <p className="text-[11px] text-[#6b7280]">{featuredEvent.formattedDate}</p>
                  </div>
                </div>

                {/* Time */}
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#fdfcf7] border border-[#e5ebd9] flex items-start gap-2.5 sm:gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b7280]">
                      Time / ಸಮಯ
                    </span>
                    <p className="text-xs font-bold text-[#112313] leading-snug">{featuredEvent.timeKannada}</p>
                    <p className="text-[11px] text-[#6b7280]">{featuredEvent.time}</p>
                  </div>
                </div>

                {/* Venue */}
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#fdfcf7] border border-[#e5ebd9] flex items-start gap-2.5 sm:gap-3 sm:col-span-2">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b7280]">
                      Venue / ಸ್ಥಳ
                    </span>
                    <p className="text-xs font-bold text-[#112313] leading-relaxed">
                      {featuredEvent.venue.fullAddressKannada}
                    </p>
                  </div>
                </div>

                {/* Registration Fee */}
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#fdf8ef] border border-[#f5e4c6] flex items-start gap-2.5 sm:gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#f8ebd3] text-[#b36b00] shrink-0">
                    <Ticket className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8a5608]">
                      Fee / ಶುಲ್ಕ
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-[#965600]">
                      {featuredEvent.registrationFee.formattedKannada}
                    </p>
                  </div>
                </div>

                {/* Contact */}
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#fdfcf7] border border-[#e5ebd9] flex items-start gap-2.5 sm:gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b7280]">
                      Contact / ಸಂಪರ್ಕಿಸಿ
                    </span>
                    <a
                      href={`tel:${featuredEvent.contact.phone}`}
                      className="text-xs font-bold text-[#2d6138] hover:underline block"
                    >
                      {featuredEvent.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Special Attractions Pills */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#4b5563] block mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#2d6138]" /> Key Highlights
                </span>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {featuredEvent.attractions.map((att, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium bg-[#f4f7f1] text-[#2d6138] border border-[#d6e5d0]"
                    >
                      {idx === 0 && <Compass className="w-3.5 h-3.5 text-[#2d6138]" />}
                      {idx === 1 && <Music className="w-3.5 h-3.5 text-[#2d6138]" />}
                      {idx === 2 && <UtensilsCrossed className="w-3.5 h-3.5 text-[#d4820a]" />}
                      {att.titleKannada} ({att.title})
                    </span>
                  ))}
                </div>
              </div>

              {/* Requirement 4: Actions to open modal / view event details */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  onClick={() => handleOpenModal(featuredEvent)}
                  className="btn btn-primary w-full sm:flex-1 py-3 px-4 text-xs uppercase tracking-wider font-bold shadow-md justify-center"
                >
                  <ZoomIn className="w-4 h-4" />
                  View Event Poster &amp; Details
                </button>
                <Link
                  href={`/events/${featuredEvent.slug}`}
                  className="btn btn-outline w-full sm:w-auto py-3 px-5 text-xs font-bold bg-white text-[#2d6138] border-[#2d6138] hover:bg-[#2d6138] hover:text-white transition-all flex items-center justify-center gap-1.5"
                >
                  Event Page <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Requirement 4: Dedicated modal */}
      <EventModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
