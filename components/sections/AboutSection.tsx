"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Leaf, Droplets, Sun, Award, TreePine } from "lucide-react";

const MILESTONES = [
  { year: "2008", title: "Founded",          desc: "Agriyana began its agri-tourism mission in Mysuru" },
  { year: "2014", title: "Network Growth",    desc: "Expanded farm network across Karnataka" },
  { year: "2019", title: "Tourism Launch",    desc: "Launched curated agri-tourism experiences" },
  { year: "2024", title: "Growing Network",   desc: "Connecting urban communities with rural Karnataka" },
];

const PILLARS = [
  { icon: Leaf, label: "Organic and sustainable farm practices", color: "#2d6138" },
  { icon: Droplets, label: "Water-smart irrigation & soil regeneration", color: "#1e6091" },
  { icon: Sun, label: "Solar-powered and eco-conscious operations", color: "#d4820a" },
  { icon: Award, label: "Guided by national institutional bodies", color: "#b35e1a" },
  { icon: TreePine, label: "Preserving Karnataka's rich rural heritage", color: "#386641" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" aria-label="About Agriyana" className="section-padding bg-[#fefcf7] relative overflow-hidden">
      {/* Subtle bg texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #2d6138 1px, transparent 0)", backgroundSize: "40px 40px" }}
      />

      <div className="container-site relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-24 items-center">

          {/* ── Image Side ─────────────────────────────────────────── */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
              <Image
                src="/farms/disha-farm/cover.jpg"
                alt="Disha Farm — authentic Karnataka agri-tourism farm landscape"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0" style={{
                background: "linear-gradient(135deg, rgba(7,18,9,0.3) 0%, transparent 60%)"
              }} />
            </div>

            {/* Floating badge 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 md:right-4 glass-light rounded-2xl shadow-xl p-4 flex items-center gap-3"
              style={{ border: "1px solid rgba(147,196,158,0.4)" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #eaf4ec, #c8e4ce)" }}
              >
                <Leaf className="w-5 h-5 text-[#2d6138]" />
              </div>
              <div>
                <p className="font-bold text-[#0d1f0e] text-sm">100% Organic</p>
                <p className="text-[#6b7280] text-xs">Zero chemicals used</p>
              </div>
            </motion.div>

            {/* Floating badge 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="absolute -top-5 -left-4 md:left-4 glass-light rounded-2xl shadow-xl p-3.5 flex items-center gap-3"
              style={{ border: "1px solid rgba(240,188,96,0.4)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #fef8ec, #fcefd0)" }}
              >
                <Award className="w-4.5 h-4.5 text-[#d4820a]" />
              </div>
              <div>
                <p className="font-bold text-[#0d1f0e] text-xs">Established 2024</p>
                <p className="text-[#6b7280] text-[11px]">Registered in Mysuru</p>
              </div>
            </motion.div>

            {/* Decorative circle */}
            <div
              aria-hidden="true"
              className="absolute -top-8 -left-8 w-40 h-40 rounded-full -z-10 opacity-30"
              style={{ background: "radial-gradient(circle, #93c49e, transparent)" }}
            />
          </motion.div>

          {/* ── Text Side ──────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label mb-5">About Agriyana</span>
            <div className="divider my-5" aria-hidden="true" />

            <h2 className="display-heading mb-6 text-balance">
              Rooted in the Soil,{" "}
              <em>Growing with Purpose</em>
            </h2>

            <p className="text-[#4b5563] leading-relaxed mb-4 text-pretty">
              Agriyana Tourism Private Limited was founded with a clear purpose — to promote
              India&apos;s rich rural heritage through authentic, immersive agri-tourism
              experiences in Karnataka.
            </p>
            <p className="text-[#4b5563] leading-relaxed mb-8 text-pretty">
              From helping farming communities connect with urban visitors, to creating
              meaningful educational farm experiences for schools, families, and corporate
              groups — everything we do is guided by a deep respect for nature, community,
              and sustainable rural livelihoods.
            </p>

            {/* Feature list */}
            <ul className="space-y-3.5 mb-10" role="list">
              {PILLARS.map(({ icon: Icon, label, color }) => (
                <li key={label} className="flex items-center gap-3 group">
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: color + "18", border: `1px solid ${color}30` }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color }} />
                  </span>
                  <span className="text-[#374151] text-sm font-medium">{label}</span>
                </li>
              ))}
            </ul>

            <Link href="/about" className="btn btn-primary inline-flex shadow-lg">
              Read Our Full Story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* ── Timeline ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mt-24"
        >
          <div className="text-center mb-12">
            <h3 className="section-heading mb-3">Our Journey</h3>
            <div className="divider mx-auto" />
          </div>

          <div className="relative">
            {/* Line */}
            <div
              className="hidden md:block absolute top-5 left-0 right-0 h-px"
              style={{ background: "linear-gradient(to right, transparent, #c8e4ce, #f0bc60, #c8e4ce, transparent)" }}
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center relative"
                >
                  {/* Dot */}
                  <div
                    className="w-10 h-10 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xs relative z-10"
                    style={{ background: "linear-gradient(135deg, #2d6138, #d4820a)" }}
                  >
                    {i + 1}
                  </div>
                  <div
                    className="text-2xl font-serif font-bold mb-1"
                    style={{ color: "#2d6138" }}
                  >
                    {m.year}
                  </div>
                  <div className="font-semibold text-[#0d1f0e] text-sm mb-1">{m.title}</div>
                  <div className="text-[#6b7280] text-xs leading-relaxed">{m.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
