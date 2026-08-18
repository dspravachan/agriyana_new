"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, ZoomIn, Globe, Sparkles } from "lucide-react";
import { AgriyanaEvent } from "@/types";

interface EventPosterCardProps {
  event: AgriyanaEvent;
  onOpenModal?: () => void;
}

export default function EventPosterCard({ event, onOpenModal }: EventPosterCardProps) {
  const [posterLang, setPosterLang] = useState<"en" | "kn">("en");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activePoster =
    posterLang === "en"
      ? event.posterImageEn || event.posterImage
      : event.posterImage;

  const activePosterAlt =
    posterLang === "en"
      ? event.posterAltEn || event.posterAlt
      : event.posterAlt;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Poster Version Switcher */}
      <div className="w-full flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 mb-3 bg-black/40 backdrop-blur-md p-2 rounded-xl border border-white/15 text-xs font-semibold text-white shadow-md">
        <span className="text-white/80 pl-1 text-[11px] uppercase tracking-wider font-medium flex items-center gap-1">
          <Globe className="w-3.5 h-3.5 text-[#9dcea8]" /> Poster Language:
        </span>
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

      {/* Poster Graphic Container (object-contain ensures NO text cut off) */}
      <div
        onClick={() => onOpenModal ? onOpenModal() : setIsFullscreen(true)}
        className="group relative w-full aspect-[1/1.38] rounded-2xl overflow-hidden shadow-2xl cursor-pointer border-2 border-white/20 bg-[#071208] flex items-center justify-center p-1.5 transition-all duration-300 hover:border-white/40"
        role="button"
        tabIndex={0}
        aria-label={`View official ${posterLang === "en" ? "English" : "Kannada"} poster`}
      >
        <Image
          src={activePoster}
          alt={activePosterAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 500px"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          quality={95}
        />

        {/* Overlay hover prompt */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-center pointer-events-none">
          <span className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white text-[#0d1f0e] shadow-lg group-hover:bg-[#2d6138] group-hover:text-white transition-all">
            <ZoomIn className="w-4 h-4 text-[#2d6138] group-hover:text-white" />
            Click to Expand Full Poster ({posterLang === "en" ? "English" : "Kannada"})
          </span>
        </div>
      </div>

      {/* Download Action Buttons */}
      <div className="mt-4 w-full flex flex-wrap gap-2 justify-center">
        {event.posterImageEn && (
          <a
            href={event.posterImageEn}
            download="Agriyana-Nati-Habba-2026-Poster-English.png"
            className="btn btn-primary text-xs font-bold py-2.5 px-4 shadow-sm flex-1 text-center justify-center"
          >
            <Download className="w-4 h-4" /> Download English Poster
          </a>
        )}
        <a
          href={event.posterImage}
          download="Agriyana-Nati-Habba-2026-Poster-Kannada.jpeg"
          className="btn btn-secondary text-xs font-bold py-2.5 px-4 shadow-sm flex-1 text-center justify-center"
        >
          <Download className="w-4 h-4" /> Download Kannada Poster
        </a>
      </div>

      {/* Lightbox Modal (Fallback if no external modal handler) */}
      {isFullscreen && !onOpenModal && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <div className="relative w-full max-w-3xl aspect-[1/1.38] bg-[#0d1f0e] rounded-2xl overflow-hidden p-2">
            <Image
              src={activePoster}
              alt={activePosterAlt}
              fill
              className="object-contain"
            />
          </div>
          <p className="text-white/80 text-xs mt-3">Click anywhere to close lightbox</p>
        </div>
      )}
    </div>
  );
}
