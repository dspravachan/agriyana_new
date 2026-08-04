"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems } from "@/lib/data";
import { X, ZoomIn } from "lucide-react";

const CATEGORIES = ["All", "Landscapes", "Farming", "Experiences", "Tourism", "Animals", "Nursery", "Equipment"];

export default function GallerySection() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState("");

  const filtered =
    active === "All" ? galleryItems : galleryItems.filter((g) => g.category === active);

  return (
    <section
      id="gallery"
      aria-label="Photo Gallery"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #fefcf7 0%, #f4f8f5 50%, #fef9ec 100%)" }}
    >
      {/* Background decoration */}
      <div className="absolute -top-40 left-0 w-[500px] h-[500px] pointer-events-none opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #2d6138, transparent)" }} />

      <div className="container-site relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="section-label mb-5">Visual Diary</span>
          <h2 className="display-heading mt-5 mb-5">
            A Glimpse of <em>Farm Life</em>
          </h2>
          <p className="text-[#6b7280] text-sm leading-relaxed">
            Step inside our world — from misty morning fields to vibrant harvest festivals.
          </p>
        </motion.div>

        {/* Filter tabs — pill style */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Gallery filter"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-250"
              style={{
                background: active === cat
                  ? "linear-gradient(135deg, #2d6138, #1b3d1e)"
                  : "rgba(45,97,56,0.06)",
                color: active === cat ? "#fff" : "#2d6138",
                border: active === cat ? "2px solid transparent" : "2px solid rgba(45,97,56,0.15)",
                boxShadow: active === cat ? "0 4px 16px rgba(45,97,56,0.3)" : "none",
                transform: active === cat ? "scale(1.05)" : "scale(1)",
              }}
              suppressHydrationWarning
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          role="list"
        >
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.button
                key={item.id}
                layout
                role="listitem"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.38, delay: i * 0.04 }}
                onClick={() => { setLightbox(item.image); setLightboxAlt(item.alt); }}
                aria-label={`View full size: ${item.alt}`}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                  i % 5 === 0 ? "row-span-2" : ""
                }`}
                style={{
                  aspectRatio: i % 5 === 0 ? "3/4" : "4/3",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                  transition: "box-shadow 0.3s ease, transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "scale(1.01)";
                  el.style.boxShadow = "0 16px 40px rgba(0,0,0,0.14)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "";
                  el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)";
                }}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-600"
                  style={{ transitionDuration: "600ms" }}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-350 flex flex-col items-center justify-end p-4">
                  {/* Zoom icon */}
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-350">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white text-xs font-semibold text-center leading-snug translate-y-2 group-hover:translate-y-0 transition-transform duration-350 delay-50">
                    {item.alt}
                  </span>
                </div>

                {/* Category pill */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(45,97,56,0.85)", backdropFilter: "blur(8px)" }}>
                  {item.category}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              aria-label="Close lightbox"
              className="absolute top-5 right-5 text-white w-11 h-11 rounded-full flex items-center justify-center transition-all"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}
              onClick={() => setLightbox(null)}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.25)"}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"}
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl w-full max-h-[85vh] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox}
                alt={lightboxAlt}
                width={1400}
                height={900}
                className="w-full h-full object-contain"
              />
              {lightboxAlt && (
                <div className="absolute bottom-0 left-0 right-0 px-6 py-4 text-center"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>
                  <p className="text-white/80 text-sm">{lightboxAlt}</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
