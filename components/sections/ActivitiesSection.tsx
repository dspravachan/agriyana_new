"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Compass,
  Sprout,
  Footprints,
  Utensils,
  Heart,
  Camera,
  Leaf,
  Palette,
  ArrowRight,
  LucideIcon
} from "lucide-react";

interface ActivityItem {
  icon: LucideIcon;
  name: string;
  desc: string;
  color: string;
  light: string;
}

// Verified farm activities offered at Disha Farm and Archana Farm (using clean Lucide icons)
const ACTIVITIES: ActivityItem[] = [
  { icon: Compass,    name: "Farm & Orchard Walks", desc: "Guided tours through working crops, orchards & greenery", color: "#2d6138", light: "#edf7ef" },
  { icon: Sprout,     name: "Seasonal Harvesting", desc: "Hands-on harvesting of fresh produce with local farmers", color: "#d4820a", light: "#fef8ec" },
  { icon: Footprints, name: "Nature Trails",       desc: "Peaceful walking trails through natural farm landscapes", color: "#3d7d4a", light: "#edf7ef" },
  { icon: Utensils,   name: "Traditional Farm Meals", desc: "Authentic Karnataka woodfire meals served fresh", color: "#b35e1a", light: "#fdf5eb" },
  { icon: Heart,      name: "Animal Interaction", desc: "Interact warmly with farm cows, calves & livestock", color: "#2d6138", light: "#edf7ef" },
  { icon: Camera,     name: "Farm Photography",    desc: "Capture the rustic beauty of rural Karnataka scenery", color: "#d4820a", light: "#fef8ec" },
  { icon: Leaf,       name: "Organic Farming",     desc: "Learn sowing, composting & organic soil care", color: "#3d7d4a", light: "#edf7ef" },
  { icon: Palette,    name: "Pottery Workshop",    desc: "Traditional clay pottery session with skilled artisans", color: "#b35e1a", light: "#fdf5eb" },
];

export default function ActivitiesSection() {
  return (
    <section
      id="activities"
      aria-label="Farm Activities"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #fefcf7 0%, #f7f4ed 50%, #fef8ec 100%)" }}
    >
      {/* Decorative ambient background */}
      <div
        className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #2d6138, transparent)" }}
      />

      <div className="container-site relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#edf7ef] text-[#2d6138] border border-[#9dcea8] mb-4 inline-block">
            Authentic Farm Activities
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0d1f0e] mb-4">
            Curated Experiences at Our Farms
          </h2>
          <div className="w-16 h-0.5 bg-[#d4820a] mx-auto mb-4" />
          <p className="text-[#5c685d] text-sm leading-relaxed max-w-2xl mx-auto">
            From guided orchard walks and seasonal harvesting to traditional pottery and woodfire dining — every activity is rooted in Karnataka&apos;s rich agricultural heritage.
          </p>
        </motion.div>

        {/* Verified Activity Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {ACTIVITIES.map((act, i) => {
            const Icon = act.icon;
            return (
              <motion.div
                key={act.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-[#e2d5bc] shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center justify-between group"
              >
                <div>
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 shadow-inner"
                    style={{ background: act.light, border: `1px solid ${act.color}30` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: act.color }} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#0d1f0e] mb-2 group-hover:text-[#2d6138] transition-colors">
                    {act.name}
                  </h3>
                  <p className="text-[#5c685d] text-xs leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            href="/farms"
            className="btn btn-primary text-xs font-bold uppercase tracking-wider py-3.5 px-8 shadow-md"
          >
            View Destination Details
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
