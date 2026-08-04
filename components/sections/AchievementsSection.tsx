"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Users, MapPin, Star } from "lucide-react";
import { achievements } from "@/lib/data";

const ICON_MAP = {
  Calendar,
  Users,
  MapPin,
  Star,
} as const;

export default function AchievementsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="achievements"
      ref={ref}
      aria-label="Trust and Achievements"
      className="section-padding bg-white border-b border-[#e5e0d5]"
    >
      <div className="container-site">
        {/* ─── Scrolling Brand Strip ──────────────────────────────────── */}
        <div className="overflow-hidden mb-12">
          <div className="animate-marquee flex gap-12 items-center whitespace-nowrap w-max">
            {Array.from({ length: 2 }).map((_, i) =>
              [
                "🌿 Certified Organic",
                "🏅 Award-Winning Farm Tourism",
                "🌱 Sustainable Agriculture",
                "🤝 Community First",
                "🌾 15+ Years Experience",
                "📍 Pan-India Network",
                "🌿 Certified Organic",
                "🏅 Award-Winning Farm Tourism",
                "🌱 Sustainable Agriculture",
                "🤝 Community First",
                "🌾 15+ Years Experience",
                "📍 Pan-India Network",
              ].map((txt, j) => (
                <span
                  key={`${i}-${j}`}
                  className="text-[#3a8f2a] font-semibold text-sm uppercase tracking-widest"
                >
                  {txt}
                </span>
              ))
            )}
          </div>
        </div>

        {/* ─── Achievement Cards ──────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6" role="list">
          {achievements.map((item, i) => {
            const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP];
            return (
              <motion.article
                key={item.id}
                role="listitem"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#f0f8ec] hover:bg-[#d4edcc] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="w-12 h-12 rounded-full bg-[#3a8f2a]/10 flex items-center justify-center mb-4"
                >
                  <Icon className="w-6 h-6 text-[#3a8f2a]" />
                </span>
                <span className="font-sans font-extrabold text-3xl md:text-4xl text-[#14320a] tracking-tight leading-none mb-1">
                  {item.value}
                </span>
                <span className="text-[#4b5563] text-sm font-medium">{item.label}</span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
