"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, ShieldCheck, Calendar, Users } from "lucide-react";

// ─── HERO SLIDES ──────────────────────────────────────────────────────────────
// Exactly 4 slides: 2 × Disha Farm (Priority 1), 2 × Archana Farm (Priority 2)
const HERO_SLIDES = [
  {
    id: "disha-1",
    eyebrow: "🌾 Karnataka Agri Tourism — Primary Destination",
    heading: "Discover Authentic",
    headingAccent: "Farm Life at Disha",
    sub: "Immerse yourself in genuine Karnataka rural life — guided farm walks, seasonal harvesting, traditional woodfire meals, and peaceful nature trails.",
    image: "/farms/disha-farm/img1.jpg",
    imageAlt: "Lush green farm fields at Disha Farm near Mysuru",
    farmSlug: "disha-farm",
    farmName: "Disha Farm",
    farmTag: "Primary Destination",
    color: "#2d6138",
  },
  {
    id: "disha-2",
    eyebrow: "🌿 Disha Farm — Where Nature Meets Agriculture",
    heading: "Experience the Soul",
    headingAccent: "of Karnataka's Farms",
    sub: "Walk through working farm fields, meet local farmers, harvest fresh produce, and savour an authentic farm-to-table experience unlike any other.",
    image: "/farms/disha-farm/img2.jpg",
    imageAlt: "Natural farm landscape at Disha Farm — rural Karnataka",
    farmSlug: "disha-farm",
    farmName: "Disha Farm",
    farmTag: "Featured Farm",
    color: "#2d6138",
  },
  {
    id: "archana-1",
    eyebrow: "🍃 Archana Farm — Signature Destination",
    heading: "A Serene Escape to",
    headingAccent: "Archana's Orchards",
    sub: "Wander through lush organic orchards, enjoy farm-to-table gourmet dining, and breathe in the fresh countryside air of Mysuru's finest farm retreat.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=85",
    imageAlt: "Golden organic farm fields at Archana Farm, Karnataka",
    farmSlug: "archana-farm",
    farmName: "Archana Farm",
    farmTag: "Signature Stay",
    color: "#3d7d4a",
  },
  {
    id: "archana-2",
    eyebrow: "🌱 Archana Farm — Organic Farm Heritage",
    heading: "Where Organic Living",
    headingAccent: "Meets Rustic Elegance",
    sub: "From pottery workshops to traditional village meals — Archana Farm delivers an unforgettable blend of rural heritage and modern farm hospitality.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1600&q=85",
    imageAlt: "Organic vegetable harvest at Archana Farm near Mysuru",
    farmSlug: "archana-farm",
    farmName: "Archana Farm",
    farmTag: "Organic Heritage",
    color: "#3d7d4a",
  },
];

// ─── BOTTOM STATS PILLS ───────────────────────────────────────────────────────
const STATS = [
  { icon: MapPin,      label: "near Mysuru, Karnataka",         value: "2 Destinations" },
  { icon: ShieldCheck, label: "Guided by National Institutions", value: "Credible"       },
  { icon: Users,       label: "Schools, Families & Corporates", value: "All Groups"      },
  { icon: Calendar,    label: "Agri-Tourism Experiences",       value: "Book Direct"     },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % HERO_SLIDES.length);
    }, 7000);
  }, []);

  useEffect(() => {
    if (isAutoplay) startTimer();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [startTimer, isAutoplay]);

  const goTo = (idx: number) => {
    setIsAutoplay(false);
    setCurrent(idx);
    setTimeout(() => setIsAutoplay(true), 12000);
  };

  const goNext = () => goTo((current + 1) % HERO_SLIDES.length);
  const goPrev = () => goTo((current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[current];

  return (
    <section
      id="hero"
      aria-label="Agriyana Hero"
      className="relative w-full h-screen min-h-[640px] max-h-[1100px] flex flex-col overflow-hidden bg-[#071209]"
    >
      {/* ── Background Images — crossfade + slow zoom ────────────────── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id + "-bg"}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            priority
            quality={90}
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* ── Cinematic Overlays ──────────────────────────────────────── */}
      <div className="absolute inset-0 z-10" style={{
        background: "linear-gradient(110deg, rgba(7,18,9,0.94) 0%, rgba(7,18,9,0.7) 40%, rgba(7,18,9,0.2) 75%, rgba(7,18,9,0.05) 100%)"
      }} />
      <div className="absolute inset-0 z-10" style={{
        background: "linear-gradient(to top, rgba(7,18,9,0.98) 0%, rgba(7,18,9,0.4) 30%, transparent 60%)"
      }} />
      <div className="absolute inset-0 z-10" style={{
        background: "linear-gradient(to bottom, rgba(7,18,9,0.5) 0%, transparent 25%)"
      }} />

      {/* ── Floating ambient decoration ──────────────────────────────── */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div
          className="absolute w-96 h-96 rounded-full opacity-5"
          style={{
            background: "radial-gradient(circle, #5fa06c, transparent)",
            top: "20%", right: "10%",
            filter: "blur(40px)",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-64 h-64 rounded-full opacity-8"
          style={{
            background: "radial-gradient(circle, #d4820a, transparent)",
            top: "40%", right: "20%",
            filter: "blur(60px)",
            animation: "floatReverse 10s ease-in-out infinite",
          }}
        />
      </div>

      {/* ── Main Content ────────────────────────────────────────────── */}
      <div className="relative z-20 flex-1 flex flex-col justify-center container-site pt-28 pb-8">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + "-eyebrow"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.18)",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              {slide.eyebrow}
            </motion.div>
          </AnimatePresence>

          {/* Main Heading */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={slide.id + "-heading"}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="hero-headline text-white mb-3"
              style={{ textShadow: "0 2px 30px rgba(0,0,0,0.4)" }}
            >
              {slide.heading}
              <br />
              <em
                className="not-italic"
                style={{
                  background: "linear-gradient(135deg, #93c49e 0%, #f0bc60 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontStyle: "italic",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                {slide.headingAccent}
              </em>
            </motion.h1>
          </AnimatePresence>

          {/* Sub text */}
          <AnimatePresence mode="wait">
            <motion.p
              key={slide.id + "-sub"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-white/80 text-base sm:text-lg font-light leading-relaxed mb-10 max-w-xl"
            >
              {slide.sub}
            </motion.p>
          </AnimatePresence>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
          >
            <Link
              href="/book"
              className="btn btn-gold text-sm uppercase tracking-wider font-bold py-3.5 px-8 shadow-2xl"
            >
              Book Your Experience
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/farms/${slide.farmSlug}`}
              className="btn btn-outline-white text-sm font-semibold py-3.5 px-6"
            >
              Explore {slide.farmName}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom Controls Bar ──────────────────────────────────────── */}
      <div className="relative z-20 container-site pb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">

          {/* Dot nav + prev/next */}
          <div className="flex items-center gap-3">
            {/* Prev arrow */}
            <button
              onClick={goPrev}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-all"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
            </button>

            {/* Dots */}
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => goTo(idx)}
                className="transition-all duration-500 rounded-full"
                style={{
                  width: idx === current ? "36px" : "10px",
                  height: "10px",
                  background: idx === current
                    ? "linear-gradient(90deg, #93c49e, #f0bc60)"
                    : "rgba(255,255,255,0.35)",
                }}
                aria-label={`Go to slide ${idx + 1}: ${s.farmName}`}
                suppressHydrationWarning
              />
            ))}

            {/* Next arrow */}
            <button
              onClick={goNext}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-all"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
            </button>

            <span className="text-white/50 text-xs font-mono ml-1">
              {String(current + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}
            </span>
          </div>

          {/* Stats pills */}
          <div className="hidden md:flex items-center gap-2 flex-wrap">
            {STATS.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-3.5 py-2 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <Icon className="w-3.5 h-3.5 text-[#93c49e]" />
                <span className="text-white/90 text-xs font-semibold">{value}</span>
                <span className="text-white/40 text-[10px]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll Indicator (mobile) ────────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 md:hidden">
        <ChevronDown className="w-6 h-6 text-white/40 animate-scroll-bounce" />
      </div>

      {/* ── Farm Name Badge (desktop) ────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id + "-badge"}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.4 }}
          className="absolute top-28 right-6 z-20 hidden lg:flex flex-col items-end gap-1"
        >
          <span
            className="text-[9px] font-bold tracking-[0.2em] uppercase"
            style={{ color: "rgba(240,188,96,0.8)" }}
          >
            Now Featuring
          </span>
          <span
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: slide.color + "cc", backdropFilter: "blur(8px)" }}
          >
            {slide.farmTag}
          </span>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
