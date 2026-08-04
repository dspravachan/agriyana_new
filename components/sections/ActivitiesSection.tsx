"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ACTIVITIES = [
  { emoji: "🚜", name: "Tractor Rides", desc: "Scenic rides across sprawling farm estates", color: "#2d6138", light: "#eaf4ec" },
  { emoji: "🍎", name: "Fruit Picking", desc: "Harvest seasonal mangoes, guavas & chikoo", color: "#d4820a", light: "#fef8ec" },
  { emoji: "🛶", name: "Coracle Rides", desc: "Glide on the sacred Cauvery River", color: "#1e6091", light: "#e8f4fc" },
  { emoji: "🏺", name: "Pottery Wheel", desc: "Shape clay with master artisan potters", color: "#b35e1a", light: "#fdf5eb" },
  { emoji: "🌱", name: "Organic Farming", desc: "Hands-on sowing and composting workshops", color: "#386641", light: "#eaf4ec" },
  { emoji: "🔥", name: "Campfire Nights", desc: "Stargazing around warm evening firesides", color: "#8c4e00", light: "#fef3e2" },
  { emoji: "🧘‍♀️", name: "Sunrise Yoga", desc: "Guided yoga on wooden decks at dawn", color: "#6a4c93", light: "#f0ecf9" },
  { emoji: "🥗", name: "Farm-to-Table", desc: "Authentic Karnataka banana leaf feasts", color: "#3d7d4a", light: "#eaf4ec" },
  { emoji: "⛺", name: "Tent Camping", desc: "Wilderness overnight camping adventures", color: "#6b3200", light: "#fdf0e5" },
  { emoji: "🐄", name: "Animal Feeding", desc: "Bond with cows, calves & farm animals", color: "#b35e1a", light: "#fdf5eb" },
  { emoji: "🎯", name: "Village Games", desc: "Traditional outdoor games for all ages", color: "#d4820a", light: "#fef8ec" },
  { emoji: "🧗", name: "Rope Courses", desc: "Treetop adventure rope obstacles", color: "#2d6138", light: "#eaf4ec" },
];

export default function ActivitiesSection() {
  return (
    <section id="activities" aria-label="Farm Activities" className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #fefcf7 0%, #f0f7f1 40%, #fef8ec 100%)" }}
    >
      {/* Decorative blobs */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #2d6138, transparent)" }} />
      <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full pointer-events-none opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #d4820a, transparent)" }} />

      <div className="container-site relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-label mb-5">Farm Activities</span>
          <h2 className="display-heading mt-5 mb-5">
            Experiences That Make
            <br /><em>Lasting Memories</em>
          </h2>
          <p className="text-[#6b7280] leading-relaxed max-w-2xl mx-auto">
            From thrilling adventures to peaceful wellness retreats — every Agriyana
            experience is designed to delight every member of your family.
          </p>
        </motion.div>

        {/* Premium activity grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {ACTIVITIES.map((act, i) => (
            <motion.div
              key={act.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-2xl overflow-hidden cursor-default"
              style={{
                background: "#fff",
                border: "1px solid #f0e8d8",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                transition: "all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(-8px) scale(1.01)";
                el.style.boxShadow = `0 20px 48px rgba(0,0,0,0.10), 0 0 0 1.5px ${act.color}50`;
                el.style.borderColor = act.color + "40";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "";
                el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)";
                el.style.borderColor = "#f0e8d8";
              }}
            >
              {/* Top accent bar */}
              <div className="h-1 w-0 group-hover:w-full transition-all duration-500 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${act.color}, transparent)` }} />

              <div className="p-5 text-center">
                {/* Emoji with bg circle */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform duration-400 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: act.light, fontSize: "1.75rem" }}
                >
                  {act.emoji}
                </div>

                <div className="font-bold text-[#0d1f0e] text-sm mb-1.5 transition-colors duration-200 group-hover:text-[#2d6138]">
                  {act.name}
                </div>
                <div className="text-[#9ca3af] text-xs leading-relaxed hidden sm:block">
                  {act.desc}
                </div>
              </div>

              {/* Bottom tag */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 rounded-b-2xl"
                style={{ background: act.color }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >
          <Link href="/farms" className="btn btn-primary text-sm uppercase tracking-wider font-bold py-4 px-10 shadow-lg">
            Explore All Farm Activities
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
