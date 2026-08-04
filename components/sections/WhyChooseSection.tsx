"use client";

import { motion } from "framer-motion";
import { Sprout, UtensilsCrossed, Sparkles, Leaf, Compass, ShieldCheck } from "lucide-react";
import { whyItems } from "@/lib/data";

const ICON_MAP: Record<string, React.ElementType> = {
  Sprout, UtensilsCrossed, Sparkles, Leaf, Compass, ShieldCheck,
};

const COLORS = [
  { gradient: "linear-gradient(135deg, #eaf4ec, #c8e4ce)", icon: "#2d6138", glow: "#2d613820", border: "#93c49e" },
  { gradient: "linear-gradient(135deg, #fef8ec, #fcefd0)", icon: "#d4820a", glow: "#d4820a20", border: "#f0bc60" },
  { gradient: "linear-gradient(135deg, #fdf5eb, #ecc99a)", icon: "#b35e1a", glow: "#b35e1a20", border: "#da9c60" },
  { gradient: "linear-gradient(135deg, #eaf4ec, #c8e4ce)", icon: "#386641", glow: "#38664120", border: "#5fa06c" },
  { gradient: "linear-gradient(135deg, #eef0fa, #d8dcf5)", icon: "#4a5ea8", glow: "#4a5ea820", border: "#8893d6" },
  { gradient: "linear-gradient(135deg, #fef8ec, #fcefd0)", icon: "#6b3200", glow: "#6b320020", border: "#e8a030" },
];

export default function WhyChooseSection() {
  return (
    <section id="why-choose" aria-label="Why choose Agriyana" className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #fafaf8 0%, #f2f7f2 50%, #fdf8f2 100%)" }}
    >
      {/* Dot pattern bg */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.022]"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #2d6138 1.5px, transparent 0)", backgroundSize: "30px 30px" }} />

      {/* Accent glows */}
      <div className="absolute -top-24 -right-24 w-[500px] h-[500px] pointer-events-none opacity-[0.07] rounded-full"
        style={{ background: "radial-gradient(circle, #d4820a, transparent)" }} />
      <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] pointer-events-none opacity-[0.07] rounded-full"
        style={{ background: "radial-gradient(circle, #2d6138, transparent)" }} />

      <div className="container-site relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-label mb-5">Why Agriyana</span>
          <h2 className="display-heading mt-5 mb-5">
            Reasons to Choose Us for Your
            <br /><em>Farm Experience</em>
          </h2>
          <p className="text-[#6b7280] leading-relaxed max-w-2xl mx-auto">
            We don&apos;t just offer farm visits — we craft immersive, meaningful journeys that reconnect
            you with nature, culture, and the authentic rhythm of rural Karnataka.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyItems.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? Leaf;
            const color = COLORS[i % COLORS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className="group relative p-7 rounded-3xl bg-white overflow-hidden cursor-default"
                style={{
                  boxShadow: "0 2px 20px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.02)",
                  border: "1px solid #f0e8d8",
                  transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(-10px)";
                  el.style.boxShadow = `0 28px 60px rgba(0,0,0,0.10), 0 0 0 1px ${color.border}60`;
                  el.style.borderColor = color.border;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "";
                  el.style.boxShadow = "0 2px 20px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.02)";
                  el.style.borderColor = "#f0e8d8";
                }}
              >
                {/* Corner number */}
                <div
                  className="absolute top-6 right-6 font-serif font-bold text-5xl leading-none select-none"
                  style={{ color: color.glow.replace("20", "10"), letterSpacing: "-0.04em" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Background glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                  style={{ background: `radial-gradient(ellipse at 0% 0%, ${color.glow}, transparent 70%)` }}
                />

                {/* Icon */}
                <div
                  className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: color.gradient, border: `1px solid ${color.border}50` }}
                >
                  <Icon className="w-6 h-6" style={{ color: color.icon }} />
                </div>

                {/* Title */}
                <h3 className="font-bold text-[#0d1f0e] text-lg leading-snug mb-3 relative">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[#6b7280] text-sm leading-relaxed relative">{item.description}</p>

                {/* Animated bottom accent line */}
                <div
                  className="mt-6 h-[2px] w-0 group-hover:w-full rounded-full transition-all duration-600"
                  style={{ background: `linear-gradient(90deg, ${color.icon}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
