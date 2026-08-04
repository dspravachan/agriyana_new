"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryItems } from "@/lib/data";
import { X, ZoomIn } from "lucide-react";

const CATEGORIES = ["All", "Landscape", "Farming", "Accommodation", "Activities", "Nature", "Food"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string } | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((g) => g.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      {/* Page Header */}
      <section className="section-padding bg-[#122214] text-white text-center">
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Visual Storytelling
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            Agri Tourism Gallery
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Immerse yourself in authentic moments across our 7 farm havens—from sunrise valley views to pottery workshops, organic harvest feasts, and serene waterside cottages.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 bg-white border-b border-[#f0e8d8] sticky top-20 z-30 shadow-sm">
        <div className="container-site flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? "bg-[#2d6138] text-white shadow-md"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Pinterest-style Masonry Grid */}
      <section className="section-padding container-site">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImg({ src: item.image, alt: item.alt })}
              className="break-inside-avoid relative rounded-3xl overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 bg-stone-100"
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={800}
                height={600}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-[#b35e1a] text-white mb-2 inline-block">
                    {item.category}
                  </span>
                  <h3 className="text-white text-sm font-semibold leading-snug">
                    {item.alt}
                  </h3>
                </div>
                <ZoomIn className="w-5 h-5 text-white ml-auto mb-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 text-white p-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-5xl max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              width={1400}
              height={900}
              className="object-contain max-h-[85vh] w-auto"
            />
            <div className="p-4 bg-black/70 text-white text-center text-sm font-light">
              {lightboxImg.alt}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
