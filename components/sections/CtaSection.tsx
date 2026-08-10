"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Phone, MapPin, Star, Users, Shield } from "lucide-react";

const TRUST = [
  { icon: Shield, text: "Verified Agri Tourism Destinations" },
  { icon: MapPin,  text: "Near Mysuru, Karnataka" },
  { icon: Users,  text: "Families, Schools & Corporates Welcome" },
  { icon: Star,   text: "Authentic Farm Experiences" },
];

export default function CtaSection() {
  return (
    <section
      id="cta"
      aria-label="Book your experience"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(145deg, #061008 0%, #0a1a0c 35%, #0e2410 65%, #071209 100%)" }}
    >
      {/* Top wave divider */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,80 C360,20 720,60 1080,20 C1260,0 1380,30 1440,20 L1440,0 L0,0 Z" fill="#fefcf7" />
        </svg>
      </div>

      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] opacity-20 rounded-full"
          style={{ background: "radial-gradient(circle, #d4820a, transparent)", filter: "blur(80px)" }} />
        <div className="absolute top-0 left-0 w-[350px] h-[350px] opacity-12 rounded-full"
          style={{ background: "radial-gradient(circle, #2d6138, transparent)", filter: "blur(60px)" }} />
        <div className="absolute bottom-0 right-0 w-[350px] h-[350px] opacity-12 rounded-full"
          style={{ background: "radial-gradient(circle, #2d6138, transparent)", filter: "blur(60px)" }} />
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
      </div>

      <div className="container-site relative text-center pt-14">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label section-label-gold mb-6">Ready to Begin?</span>

          <h2 className="section-heading text-white mt-6 mb-4 max-w-4xl mx-auto">
            Your Dream Farm Escape
            <br />
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg, #93c49e 0%, #f0bc60 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontStyle: "italic",
              }}
            >
              Awaits You
            </em>
          </h2>

          <p className="text-white/50 text-base leading-relaxed max-w-xl mx-auto mb-10">
            Whether it&apos;s a family day visit, a romantic farm stay, a school tour, or a corporate outing
            — we have the perfect experience waiting for you.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <Link
              href="/book"
              className="btn btn-gold text-sm uppercase tracking-wider font-bold py-4 px-10 shadow-2xl"
              style={{ boxShadow: "0 8px 40px rgba(212,130,10,0.45)" }}
            >
              <Calendar className="w-4 h-4" />
              Book Your Experience
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919945051194"
              className="btn btn-outline-white text-sm font-semibold py-4 px-8"
            >
              <Phone className="w-4 h-4" />
              Call Our Tourism Desk
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {TRUST.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <Icon className="w-3.5 h-3.5 text-[#93c49e]" />
                <span className="text-xs font-medium" style={{ color: "rgba(147,196,158,0.8)" }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
