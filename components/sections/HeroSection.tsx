"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, ShieldCheck, Calendar, Star, Users } from "lucide-react";

const HERO_SLIDES = [
  {
    id: "slide-1",
    eyebrow: "🌿 Karnataka's Finest Agri Tourism",
    heading: "Escape to Pure",
    headingAccent: "Countryside Serenity",
    sub: "7 curated organic farms, heritage cottages, coracle rides & farm-to-table dining. Minutes from Mysuru.",
    image: "/farms/kotekere-farms/cover.jpg",
    imageAlt: "Wilderness nature lake view at Kotekere Farms",
    farmSlug: "kotekere-farms",
    farmName: "Kotekere Farms",
    farmTag: "Nature Adventure",
    color: "#2d6138",
  },
  {
    id: "slide-2",
    eyebrow: "🛶 Cauvery Riverside — Sacred Waters",
    heading: "Serene Waterside",
    headingAccent: "Living & Coracle Rides",
    sub: "Wake up to river breeze, sugarcane harvesting, angling, and peaceful riverside cottage stays.",
    image: "/farms/cauvery-farm/cover.jpg",
    imageAlt: "Tranquil Cauvery riverbank retreat",
    farmSlug: "cauvery-farm",
    farmName: "Cauvery Farm",
    farmTag: "Riverside Experience",
    color: "#1e6091",
  },
  {
    id: "slide-3",
    eyebrow: "🏺 Sandya Krishna — Heritage Village",
    heading: "Immerse in Timeless",
    headingAccent: "Karnataka Heritage",
    sub: "Bullock cart rides, potter's wheel crafts, ancestral haveli stays, and authentic royal thali feasts.",
    image: "/farms/sandya-krishna/cover.jpg",
    imageAlt: "Restored terracotta heritage courtyard",
    farmSlug: "sandya-krishna",
    farmName: "Sandya Krishna",
    farmTag: "Heritage Village",
    color: "#b35e1a",
  },
  {
    id: "slide-4",
    eyebrow: "🧘‍♀️ Divine Touch — Wellness Sanctuary",
    heading: "Renew Your Soul",
    headingAccent: "in Nature's Embrace",
    sub: "Ayurvedic herb gardens, sunrise yoga pavilions, detox organic cuisine, and silent meditation trails.",
    image: "/farms/divine-touch/cover.jpg",
    imageAlt: "Serene meditation deck at Divine Touch wellness farm",
    farmSlug: "divine-touch",
    farmName: "Divine Touch",
    farmTag: "Wellness Retreat",
    color: "#6a4c93",
  },
];

const STATS = [
  { icon: MapPin, label: "15–35 mins from Mysuru", value: "Prime Location" },
  { icon: ShieldCheck, label: "100% Certified Organic", value: "All Farms" },
  { icon: Users, label: "Happy Guests", value: "25,000+" },
  { icon: Star, label: "Avg Guest Rating", value: "4.9 ★" },
];

const staggerChild = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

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

  const slide = HERO_SLIDES[current];

  return (
    <section
      id="hero"
      aria-label="Agriyana Hero"
      className="relative w-full h-screen min-h-[640px] max-h-[1100px] flex flex-col overflow-hidden bg-[#071209]"
    >
      {/* ── Background Images ───────────────────────────────────────── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id + "-bg"}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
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
      {/* Top vignette for nav */}
      <div className="absolute inset-0 z-10" style={{
        background: "linear-gradient(to bottom, rgba(7,18,9,0.5) 0%, transparent 25%)"
      }} />

      {/* ── Floating organic decorations ────────────────────────────── */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div
          className="absolute w-96 h-96 rounded-full opacity-5"
          style={{
            background: "radial-gradient(circle, #5fa06c, transparent)",
            top: "20%",
            right: "10%",
            filter: "blur(40px)",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-64 h-64 rounded-full opacity-8"
          style={{
            background: "radial-gradient(circle, #d4820a, transparent)",
            top: "40%",
            right: "20%",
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

      {/* ── Bottom Stats Bar ─────────────────────────────────────────── */}
      <div className="relative z-20 container-site pb-8">
        {/* Slide controls */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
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

      {/* ── Scroll Indicator ─────────────────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 md:hidden">
        <ChevronDown
          className="w-6 h-6 text-white/40 animate-scroll-bounce"
        />
      </div>

      {/* ── Farm Name Badge ──────────────────────────────────────────── */}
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
