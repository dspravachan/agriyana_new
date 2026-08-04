"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Map, TreePine, Users, Star, Award, Heart } from "lucide-react";

const STATS_DATA = [
  { id: "s1", icon: Map,      value: 7,    suffix: "",    label: "Curated Farm Destinations",  color: "#2d6138",  track: "#eaf4ec" },
  { id: "s2", icon: TreePine, value: 500,  suffix: "+",   label: "Acres of Organic Land",      color: "#3d7d4a",  track: "#eaf4ec" },
  { id: "s3", icon: Users,    value: 25,   suffix: "k+",  label: "Happy Visitors Served",      color: "#d4820a",  track: "#fef8ec" },
  { id: "s4", icon: Star,     value: 4.9,  suffix: " ★",  label: "Average Guest Rating",       color: "#e8a030",  track: "#fef3e0" },
  { id: "s5", icon: Award,    value: 15,   suffix: "+",   label: "Years of Experience",        color: "#a060c8",  track: "#f2ecfd" },
  { id: "s6", icon: Heart,    value: 100,  suffix: "%",   label: "Certified Organic Farms",    color: "#1e6091",  track: "#e8f4fc" },
];

/* Animated radial ring — SVG-based */
function RingProgress({ value, max, color, track, size = 72 }: {
  value: number; max: number; color: string; track: string; size?: number;
}) {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  const [dash, setDash] = useState(0);
  const ref = useRef<SVGCircleElement>(null);
  const inView = useInView({ current: ref.current?.closest("svg") as SVGSVGElement | null }, { once: true });

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(() => setDash(pct * circ), 200);
    return () => clearTimeout(timeout);
  }, [inView, pct, circ]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto mb-4" style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth="5" />
      <circle
        ref={ref}
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={circ - dash}
        style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(0.22, 1, 0.36, 1)" }}
      />
    </svg>
  );
}

function AnimatedCounter({ value, suffix, prefix, color }: {
  value: number; suffix: string; prefix: string; color: string;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const isDecimal = value % 1 !== 0;

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + increment, value);
      setDisplay(current);
      if (current >= value) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  const formatted = isDecimal
    ? display.toFixed(1)
    : value >= 1000
    ? (display / 1000).toFixed(0) + "k"
    : Math.round(display).toString();

  return (
    <span ref={ref} className="stat-num" style={{ color }} aria-label={`${prefix}${value}${suffix}`}>
      {prefix}{formatted}{suffix}
    </span>
  );
}

// Ring max reference values
const RING_MAX: Record<string, number> = {
  s1: 10, s2: 600, s3: 30, s4: 5, s5: 20, s6: 100,
};

export default function StatisticsSection() {
  return (
    <section
      id="statistics"
      aria-label="Agriyana Statistics"
      className="section-padding relative overflow-hidden grain"
      style={{ background: "linear-gradient(135deg, #061008 0%, #0a1a0c 40%, #102015 70%, #142818 100%)" }}
    >
      {/* Top ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] opacity-20"
          style={{ background: "radial-gradient(ellipse, #d4820a 0%, transparent 70%)", top: "-80px", filter: "blur(40px)" }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 opacity-15 rounded-full"
          style={{ background: "radial-gradient(circle, #2d6138, transparent)", filter: "blur(40px)" }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 opacity-10 rounded-full"
          style={{ background: "radial-gradient(circle, #a060c8, transparent)", filter: "blur(50px)" }} />
        {/* Subtle grid lines */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      <div className="container-site relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label section-label-gold mb-5">By The Numbers</span>
          <h2 className="section-heading mt-5 text-white mb-4">
            Our Impact at a{" "}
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
              Glance
            </em>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
            Numbers that speak to our commitment to sustainable agri tourism and rural hospitality.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 lg:gap-7" role="list">
          {STATS_DATA.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                role="listitem"
                initial={{ opacity: 0, y: 44, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative p-6 rounded-3xl text-center overflow-hidden"
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.055), rgba(255,255,255,0.02))",
                  border: "1px solid rgba(255,255,255,0.09)",
                  backdropFilter: "blur(12px)",
                  transition: "all 0.35s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(-6px)";
                  el.style.boxShadow = `0 24px 60px rgba(0,0,0,0.3), 0 0 0 1px ${stat.color}40`;
                  el.style.borderColor = stat.color + "50";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "";
                  el.style.boxShadow = "";
                  el.style.borderColor = "rgba(255,255,255,0.09)";
                }}
              >
                {/* Inner radial glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 rounded-3xl pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, ${stat.color}20, transparent 70%)` }}
                />

                {/* SVG ring progress */}
                <div className="relative">
                  <RingProgress value={stat.value} max={RING_MAX[stat.id]} color={stat.color} track={stat.track} size={68} />
                  {/* Icon centered in ring */}
                  <div className="absolute inset-0 flex items-center justify-center mb-4">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                      style={{ background: stat.color + "22" }}>
                      <Icon className="w-4 h-4" style={{ color: stat.color }} />
                    </div>
                  </div>
                </div>

                {/* Number */}
                <div className="mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix="" color={stat.color} />
                </div>

                {/* Label */}
                <p className="text-white/45 text-xs font-medium uppercase tracking-wider leading-relaxed">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
