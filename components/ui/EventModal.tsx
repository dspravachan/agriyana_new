"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Globe,
  Ticket,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  UtensilsCrossed,
  Music,
  Compass,
  Download,
  Share2,
  ZoomIn,
  Wheat,
} from "lucide-react";
import { AgriyanaEvent } from "@/types";

interface EventModalProps {
  event: AgriyanaEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EventModal({ event, isOpen, onClose }: EventModalProps) {
  const [activeTab, setActiveTab] = useState<"details" | "poster">("details");
  const [posterLang, setPosterLang] = useState<"en" | "kn">("en");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !event) return null;

  const activePosterImage =
    posterLang === "en"
      ? event.posterImageEn || event.posterImage
      : event.posterImage;

  const activePosterAlt =
    posterLang === "en"
      ? event.posterAltEn || event.posterAlt
      : event.posterAlt;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${event.name} — ${event.nameKannada}`,
        text: `${event.name} at ${event.venue.name} on ${event.formattedDate}. Registration Fee: ${event.registrationFee.formatted}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#071209]/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
            className="relative w-full max-w-4xl bg-[#faf9f5] rounded-3xl shadow-2xl overflow-hidden border border-[#d6e2cf] my-auto max-h-[92vh] flex flex-col z-10"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-30 flex items-center justify-between px-5 py-4 bg-[#122414] text-white border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#2d6138] text-[#d1e7d6] border border-white/10">
                  <Wheat className="w-3.5 h-3.5 text-[#f0bc60]" />
                  Upcoming Event
                </span>
                <h3 className="font-serif text-lg font-bold text-white truncate max-w-[200px] sm:max-w-xs md:max-w-md">
                  {event.name} ({event.nameKannada})
                </h3>
              </div>

              {/* Tab Switcher & Close */}
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center bg-black/40 p-1 rounded-xl border border-white/10 text-xs">
                  <button
                    onClick={() => setActiveTab("details")}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                      activeTab === "details"
                        ? "bg-[#2d6138] text-white shadow-sm"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    Event Details
                  </button>
                  <button
                    onClick={() => setActiveTab("poster")}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                      activeTab === "poster"
                        ? "bg-[#2d6138] text-white shadow-sm"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    Full Poster
                  </button>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Close event modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile Tab Switcher */}
            <div className="sm:hidden flex border-b border-[#e2ebd9] bg-[#f0f4ec] p-1.5 text-xs font-semibold">
              <button
                onClick={() => setActiveTab("details")}
                className={`flex-1 py-2 rounded-lg text-center transition-all ${
                  activeTab === "details" ? "bg-[#2d6138] text-white shadow" : "text-[#4b5563]"
                }`}
              >
                Event Details
              </button>
              <button
                onClick={() => setActiveTab("poster")}
                className={`flex-1 py-2 rounded-lg text-center transition-all ${
                  activeTab === "poster" ? "bg-[#2d6138] text-white shadow" : "text-[#4b5563]"
                }`}
              >
                Full Poster View
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
              {activeTab === "poster" ? (
                /* Full Poster View Mode */
                <div className="flex flex-col items-center justify-center space-y-4">
                  {/* Poster Language Switcher Pills */}
                  <div className="flex flex-wrap items-center justify-center gap-2 bg-[#122414] p-1.5 rounded-2xl border border-white/10 shadow-md max-w-full">
                    <span className="text-xs font-semibold text-white/80 px-2 sm:px-3">Select Poster Version:</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setPosterLang("en")}
                        className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          posterLang === "en"
                            ? "bg-[#2d6138] text-white shadow-md border border-white/20"
                            : "text-white/60 hover:text-white"
                        }`}
                      >
                        English Poster
                      </button>
                      <button
                        onClick={() => setPosterLang("kn")}
                        className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          posterLang === "kn"
                            ? "bg-[#2d6138] text-white shadow-md border border-white/20"
                            : "text-white/60 hover:text-white"
                        }`}
                      >
                        ಕನ್ನಡ Poster
                      </button>
                    </div>
                  </div>

                  <div className="relative w-full max-w-2xl aspect-[1/1.38] rounded-2xl overflow-hidden shadow-2xl border border-[#c4d6bd] bg-[#0d1f0e] flex items-center justify-center p-1.5">
                    <Image
                      src={activePosterImage}
                      alt={activePosterAlt}
                      fill
                      priority
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 800px"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 pt-2 w-full">
                    <a
                      href={activePosterImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline text-xs font-semibold py-2.5 px-4 bg-white w-full sm:w-auto justify-center"
                    >
                      <ZoomIn className="w-4 h-4 text-[#2d6138]" /> Open High Resolution Image
                    </a>
                    {event.posterImageEn && (
                      <a
                        href={event.posterImageEn}
                        download="Agriyana-Nati-Habba-2026-Poster-English.png"
                        className="btn btn-primary text-xs font-semibold py-2.5 px-4 w-full sm:w-auto justify-center"
                      >
                        <Download className="w-4 h-4" /> Download English Poster
                      </a>
                    )}
                    <a
                      href={event.posterImage}
                      download="Agriyana-Nati-Habba-2026-Poster-Kannada.jpeg"
                      className="btn btn-secondary text-xs font-semibold py-2.5 px-4 w-full sm:w-auto justify-center"
                    >
                      <Download className="w-4 h-4" /> Download Kannada Poster
                    </a>
                  </div>
                </div>
              ) : (
                /* Details View Mode */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Poster Thumbnail Column */}
                  <div className="lg:col-span-5 flex flex-col items-center">
                    {/* Switcher above thumbnail */}
                    <div className="w-full flex items-center justify-between mb-2 bg-[#122414] p-1.5 rounded-xl text-xs font-semibold text-white">
                      <span className="text-white/70 text-[11px] pl-2 font-medium">Poster Version:</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setPosterLang("en")}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                            posterLang === "en" ? "bg-[#2d6138] text-white" : "text-white/60 hover:text-white"
                          }`}
                        >
                          English
                        </button>
                        <button
                          onClick={() => setPosterLang("kn")}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                            posterLang === "kn" ? "bg-[#2d6138] text-white" : "text-white/60 hover:text-white"
                          }`}
                        >
                          ಕನ್ನಡ
                        </button>
                      </div>
                    </div>

                    <div
                      onClick={() => setActiveTab("poster")}
                      className="group relative w-full aspect-[1/1.38] rounded-2xl overflow-hidden shadow-xl border-2 border-[#122414]/20 cursor-pointer bg-[#0d1f0e] transition-transform duration-300 hover:scale-[1.01] flex items-center justify-center p-1"
                    >
                      <Image
                        src={activePosterImage}
                        alt={activePosterAlt}
                        fill
                        priority
                        className="object-contain group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 1024px) 100vw, 400px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-center p-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 text-[#0d1f0e] backdrop-blur-md shadow">
                          <ZoomIn className="w-3.5 h-3.5 text-[#2d6138]" /> Click for Full Screen Poster
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Event Information Column */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Header Banner */}
                    <div className="border-b border-[#e2ebd9] pb-4">
                      <div className="text-xs font-bold uppercase tracking-widest text-[#2d6138] mb-1">
                        {event.organizersKannada}
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#112313] leading-tight mb-1">
                        {event.nameKannada}
                      </h2>
                      <p className="text-lg font-serif font-bold text-[#2d6138] mb-2">
                        {event.name} — {event.subtitleKannada}
                      </p>
                      <p className="text-sm italic text-[#4b5563] bg-[#eef4ea] p-3 rounded-xl border border-[#d3e3cc]">
                        &ldquo;{event.taglineKannada}&rdquo;
                      </p>
                    </div>

                    {/* Key Information Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Date */}
                      <div className="p-3.5 rounded-2xl bg-white border border-[#e2ebd9] shadow-sm flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6b7280]">
                            Date / ದಿನಾಂಕ
                          </p>
                          <p className="text-sm font-bold text-[#112313]">
                            {event.formattedDateKannada}
                          </p>
                          <p className="text-xs text-[#6b7280]">{event.formattedDate}</p>
                        </div>
                      </div>

                      {/* Time */}
                      <div className="p-3.5 rounded-2xl bg-white border border-[#e2ebd9] shadow-sm flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                          <Clock className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6b7280]">
                            Time / ಸಮಯ
                          </p>
                          <p className="text-sm font-bold text-[#112313]">{event.timeKannada}</p>
                          <p className="text-xs text-[#6b7280]">{event.time}</p>
                        </div>
                      </div>

                      {/* Venue */}
                      <div className="p-3.5 rounded-2xl bg-white border border-[#e2ebd9] shadow-sm flex items-start gap-3 sm:col-span-2">
                        <div className="p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6b7280]">
                            Venue / ಸ್ಥಳ
                          </p>
                          <p className="text-sm font-bold text-[#112313] mb-1">
                            {event.venue.fullAddressKannada}
                          </p>
                          <a
                            href={event.venue.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-[#2d6138] hover:underline font-semibold"
                          >
                            <Compass className="w-3.5 h-3.5" /> View on Google Maps Map Location
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      {/* Fee */}
                      <div className="p-3.5 rounded-2xl bg-[#fdf8ef] border border-[#f5e4c6] shadow-sm flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-[#f8ebd3] text-[#b36b00] shrink-0">
                          <Ticket className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8a5608]">
                            Registration Fee / ಶುಲ್ಕ
                          </p>
                          <p className="text-base font-extrabold text-[#965600]">
                            {event.registrationFee.formattedKannada}
                          </p>
                          <p className="text-[11px] text-[#8a5608]">{event.registrationFee.note}</p>
                        </div>
                      </div>

                      {/* Contact */}
                      <div className="p-3.5 rounded-2xl bg-white border border-[#e2ebd9] shadow-sm flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-[#eef5eb] text-[#2d6138] shrink-0">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6b7280]">
                            Contact / ಸಂಪರ್ಕಿಸಿ
                          </p>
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

                    {/* Event Specialties (ನಾಟಿ ಹಬ್ಬದ ವಿಶೇಷತೆಗಳು) */}
                    <div>
                      <h4 className="font-serif text-lg font-bold text-[#112313] mb-3 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#2d6138]" />
                        ನಾಟಿ ಹಬ್ಬದ ವಿಶೇಷತೆಗಳು (Specialties)
                      </h4>
                      <div className="space-y-2.5">
                        {event.specialties.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-white border border-[#e5ebd9] text-xs space-y-0.5"
                          >
                            <p className="font-bold text-[#112313] flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#2d6138]" />
                              {item.titleKannada} — {item.title}
                            </p>
                            <p className="text-[#4b5563] pl-5 leading-relaxed">{item.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Special Attractions (ವಿಶೇಷ ಆಕರ್ಷಣೆಗಳು) */}
                    <div>
                      <h4 className="font-serif text-lg font-bold text-[#112313] mb-3 flex items-center gap-2">
                        <UtensilsCrossed className="w-4 h-4 text-[#d4820a]" />
                        ವಿಶೇಷ ಆಕರ್ಷಣೆಗಳು (Special Attractions)
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {event.attractions.map((att, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-[#fdfbf7] border border-[#eee4d2] text-center flex flex-col justify-center items-center"
                          >
                            {idx === 0 && <Compass className="w-5 h-5 text-[#2d6138] mb-1" />}
                            {idx === 1 && <Music className="w-5 h-5 text-[#2d6138] mb-1" />}
                            {idx === 2 && <UtensilsCrossed className="w-5 h-5 text-[#d4820a] mb-1" />}
                            <p className="font-bold text-xs text-[#112313]">{att.titleKannada}</p>
                            <p className="text-[11px] text-[#6b7280]">{att.title}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Slogans Banner */}
                    <div className="flex flex-wrap items-center justify-center gap-2 p-3 rounded-xl bg-[#122414] text-white text-center text-xs font-bold">
                      {event.circleSlogans.map((s, idx) => (
                        <span key={idx} className="flex items-center gap-1">
                          <span className="text-[#f0bc60]">{s.kn}</span>
                          {idx < event.circleSlogans.length - 1 && <span className="text-white/40">•</span>}
                        </span>
                      ))}
                    </div>

                    {/* Call to Action Footer */}
                    <div className="pt-2 flex flex-wrap gap-3">
                      <a
                        href={`tel:${event.contact.phone}`}
                        className="btn btn-primary flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider"
                      >
                        <Phone className="w-4 h-4" /> Call to Register ({event.contact.phoneDisplay})
                      </a>
                      <button
                        onClick={handleShare}
                        className="btn btn-outline py-3 px-4 text-xs font-bold bg-white"
                      >
                        <Share2 className="w-4 h-4 text-[#2d6138]" /> {copied ? "Copied Link!" : "Share Event"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
