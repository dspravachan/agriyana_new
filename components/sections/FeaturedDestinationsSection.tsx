"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView, Variants } from "framer-motion";
import { ArrowRight, MapPin, Star, Clock } from "lucide-react";
import { FARMS } from "@/lib/farms";
import { useRef } from "react";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function FeaturedDestinationsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="destinations" className="section-padding bg-[#fefcf7] relative">
      {/* Decorative bg */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, #2d6138, transparent)" }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, #d4820a, transparent)" }}
        />
      </div>

      <div className="container-site relative">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-label mb-5">Our Farm Network</span>
          <h2 className="display-heading mt-5 mb-5">
            7 Unique Farm Havens,
            <br />
            <em>One Premium Network</em>
          </h2>
          <p className="text-[#6b7280] text-base leading-relaxed max-w-2xl mx-auto">
            Each Agriyana destination offers its own distinct personality—from riverfront walks
            to hilltop retreats, heritage villages, and wellness sanctuaries.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {FARMS.map((farm, i) => (
            <motion.article
              key={farm.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="card-premium group flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.75rem]">
                <Image
                  src={farm.coverImage}
                  alt={farm.coverImageAlt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{ transitionDuration: "700ms" }}
                />
                {/* Overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: "linear-gradient(to top, rgba(7,18,9,0.85) 0%, rgba(7,18,9,0.35) 45%, transparent 100%)",
                  }}
                />

                {/* Top badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span
                    className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
                    style={{
                      background: farm.accentColor + "cc",
                      backdropFilter: "blur(8px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    {farm.identity}
                  </span>
                  <div
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold text-[#0d1f0e]"
                    style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)" }}
                  >
                    <Star className="w-3 h-3 fill-[#d4820a] text-[#d4820a]" />
                    {farm.stats?.[1]?.value?.replace("★", "") ?? "4.9"}
                  </div>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-2xl font-semibold leading-tight mb-1">
                    {farm.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-white/75">
                    <MapPin className="w-3.5 h-3.5 text-[#93c49e]" />
                    <span>{farm.location.district} · {farm.location.distanceFromMysuru}</span>
                  </div>
                </div>

                {/* Hover CTA overlay */}
                <Link
                  href={`/farms/${farm.slug}`}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <span
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white"
                    style={{
                      background: "rgba(7,18,9,0.6)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.25)",
                    }}
                  >
                    Explore Farm <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[#6b7280] text-sm leading-relaxed mb-5 line-clamp-2">
                  {farm.description}
                </p>

                {/* Activity pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {farm.activities.slice(0, 3).map((act) => (
                    <span
                      key={act.id}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
                      style={{ background: farm.accentColorLight, color: farm.accentColor }}
                    >
                      {act.emoji} {act.name}
                    </span>
                  ))}
                  {farm.activities.length > 3 && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#f5ecda] text-[#6b7280] text-[11px] font-medium">
                      +{farm.activities.length - 3} more
                    </span>
                  )}
                </div>

                {/* Footer */}
                <div
                  className="mt-auto pt-4 border-t flex items-center justify-between"
                  style={{ borderColor: "#f5ecda" }}
                >
                  <div>
                    <div className="flex items-center gap-1 text-[10px] text-[#6b7280] uppercase font-bold tracking-wider mb-0.5">
                      <Clock className="w-3 h-3" />
                      Starts From
                    </div>
                    <div className="text-xl font-bold text-[#0d1f0e]">
                      {farm.packages[0]?.price ?? "₹1,199"}
                      <span className="text-xs font-normal text-[#6b7280] ml-1">/ day</span>
                    </div>
                  </div>

                  <Link
                    href={`/farms/${farm.slug}`}
                    className="btn btn-outline text-[11px] font-bold py-2.5 px-4 group-hover:bg-[#2d6138] group-hover:text-white group-hover:border-[#2d6138] transition-all"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >
          <Link href="/farms" className="btn btn-primary text-sm uppercase tracking-wider font-bold py-4 px-10 shadow-lg">
            View All 7 Farm Destinations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
