"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);

  const next = useCallback(() => {
    setDir(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDir(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const t = testimonials[current];
  const prevIdx = (current - 1 + testimonials.length) % testimonials.length;
  const nextIdx = (current + 1) % testimonials.length;

  return (
    <section
      id="testimonials"
      aria-label="Customer Testimonials"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(145deg, #071209 0%, #0e2010 45%, #122814 100%)" }}
    >
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(147,196,158,0.8) 1px, transparent 0)", backgroundSize: "40px 40px" }} />

      {/* Ambient glows */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[300px] opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #d4820a, transparent)", filter: "blur(60px)", top: "-40px" }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-10 pointer-events-none rounded-full"
        style={{ background: "radial-gradient(circle, #2d6138, transparent)", filter: "blur(50px)" }} />

      <div className="container-site relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-label section-label-gold mb-5">Guest Stories</span>
          <h2 className="section-heading mt-5 mb-4 text-white">
            Words from Our{" "}
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg, #93c49e, #f0bc60)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontStyle: "italic",
              }}
            >
              Community
            </em>
          </h2>
          <p className="text-white/40 text-sm leading-relaxed">
            Real experiences from guests who've discovered the magic of rural Karnataka.
          </p>
        </motion.div>

        {/* Three-card layout — side cards are preview */}
        <div className="relative max-w-6xl mx-auto">
          {/* Side preview cards */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Prev peek card */}
            <div
              className="w-64 shrink-0 cursor-pointer"
              onClick={prev}
              style={{ transform: "scale(0.88) translateX(40px)", transformOrigin: "right center", opacity: 0.4, transition: "all 0.5s ease" }}
            >
              <div className="rounded-2xl p-6 text-center"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="w-12 h-12 rounded-full overflow-hidden mx-auto mb-3 ring-2 ring-white/20">
                  <Image src={testimonials[prevIdx].avatar} alt="" width={48} height={48} className="object-cover" />
                </div>
                <p className="text-white/60 text-xs italic line-clamp-2">"{testimonials[prevIdx].quote.slice(0, 60)}…"</p>
                <p className="text-white/40 text-[10px] mt-2 font-semibold">{testimonials[prevIdx].name}</p>
              </div>
            </div>

            {/* Main testimonial */}
            <div className="flex-1">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.blockquote
                  key={t.id}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -dir * 60 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-3xl p-8 md:p-12 text-center"
                  style={{
                    background: "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
                    backdropFilter: "blur(24px)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    boxShadow: "0 24px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(240,188,96,0.1)",
                  }}
                >
                  {/* Decorative quote icon */}
                  <div
                    className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #d4820a, #8c4e00)", boxShadow: "0 4px 16px rgba(212,130,10,0.5)" }}
                  >
                    <Quote className="w-4 h-4 text-white" />
                  </div>

                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6 mt-4" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#f0bc60] text-[#f0bc60]" aria-hidden="true" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-white/85 text-lg md:text-xl leading-relaxed italic font-light mb-8 max-w-2xl mx-auto">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  {/* Divider */}
                  <div className="w-16 h-px mx-auto mb-6" style={{ background: "linear-gradient(to right, transparent, rgba(240,188,96,0.5), transparent)" }} />

                  {/* Author */}
                  <footer className="flex flex-col items-center gap-3">
                    <div
                      className="relative w-16 h-16 rounded-full overflow-hidden"
                      style={{ border: "2px solid rgba(240,188,96,0.4)" }}
                    >
                      <Image
                        src={t.avatar}
                        alt={`Photo of ${t.name}`}
                        fill
                        className="object-cover"
                        sizes="64px"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <cite className="not-italic font-bold text-white text-base block">{t.name}</cite>
                      <span className="text-white/40 text-sm">{t.role} · {t.location}</span>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Next peek card */}
            <div
              className="w-64 shrink-0 cursor-pointer"
              onClick={next}
              style={{ transform: "scale(0.88) translateX(-40px)", transformOrigin: "left center", opacity: 0.4, transition: "all 0.5s ease" }}
            >
              <div className="rounded-2xl p-6 text-center"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="w-12 h-12 rounded-full overflow-hidden mx-auto mb-3 ring-2 ring-white/20">
                  <Image src={testimonials[nextIdx].avatar} alt="" width={48} height={48} className="object-cover" />
                </div>
                <p className="text-white/60 text-xs italic line-clamp-2">"{testimonials[nextIdx].quote.slice(0, 60)}…"</p>
                <p className="text-white/40 text-[10px] mt-2 font-semibold">{testimonials[nextIdx].name}</p>
              </div>
            </div>
          </div>

          {/* Mobile layout — single card */}
          <div className="lg:hidden">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={t.id + "-mobile"}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -dir * 40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl p-8 text-center"
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #d4820a, #8c4e00)" }}>
                  <Quote className="w-4 h-4 text-white" />
                </div>
                <div className="flex justify-center gap-1 mb-5 mt-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#f0bc60] text-[#f0bc60]" />
                  ))}
                </div>
                <p className="text-white/80 text-base leading-relaxed italic mb-6">&ldquo;{t.quote}&rdquo;</p>
                <footer className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#f0bc60]/30">
                    <Image src={t.avatar} alt={t.name} width={48} height={48} className="object-cover" />
                  </div>
                  <div>
                    <cite className="not-italic font-bold text-white text-sm block">{t.name}</cite>
                    <span className="text-white/40 text-xs">{t.role} · {t.location}</span>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-250 group"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.14)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4820a"; (e.currentTarget as HTMLElement).style.borderColor = "#d4820a"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.14)"; }}
              suppressHydrationWarning
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>

            <div className="flex gap-2" role="tablist">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
                  className="rounded-full transition-all duration-400"
                  style={{
                    width: i === current ? "28px" : "8px",
                    height: "8px",
                    background: i === current ? "#f0bc60" : "rgba(255,255,255,0.2)",
                  }}
                  suppressHydrationWarning
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-250"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.14)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4820a"; (e.currentTarget as HTMLElement).style.borderColor = "#d4820a"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.14)"; }}
              suppressHydrationWarning
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
