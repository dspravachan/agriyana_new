"use client";

import Link from "next/link";
import { Leaf, MapPin, Phone, Mail, Share2, ExternalLink, Play, MessageCircle } from "lucide-react";
import { NAV_LINKS, SITE_NAME, SOCIAL_LINKS, SITE_DESCRIPTION } from "@/constants";
import { FARMS } from "@/lib/farms";

const EXPERIENCE_LINKS = [
  { label: "Day Visit Packages", href: "/day-visits" },
  { label: "Heritage Farm Stays", href: "/farm-stays" },
  { label: "School Educational Tours", href: "/educational-tours" },
  { label: "Corporate Team Outings", href: "/corporate-retreats" },
  { label: "Photo & Video Gallery", href: "/gallery" },
];

const SOCIAL = [
  { href: SOCIAL_LINKS.instagram, icon: Share2, label: "Instagram" },
  { href: SOCIAL_LINKS.facebook, icon: ExternalLink, label: "Facebook" },
  { href: SOCIAL_LINKS.youtube, icon: Play, label: "YouTube" },
  { href: SOCIAL_LINKS.whatsapp, icon: MessageCircle, label: "WhatsApp" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="relative overflow-hidden" style={{
      background: "linear-gradient(to bottom, #071209 0%, #0a160b 60%, #030803 100%)"
    }}>
      {/* Top decorative gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, #2d6138, #d4820a, #2d6138, transparent)" }}
        aria-hidden="true"
      />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/3 w-[600px] h-[300px] opacity-8 rounded-full"
          style={{ background: "radial-gradient(ellipse, #2d6138, transparent)", filter: "blur(60px)" }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 opacity-6 rounded-full"
          style={{ background: "radial-gradient(circle, #d4820a, transparent)", filter: "blur(80px)" }} />
      </div>

      {/* ── Newsletter Banner ─────────────────────────────────────────── */}
      <div className="relative border-b border-white/5">
        <div className="container-site py-12">
          <div
            className="rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
            style={{
              background: "linear-gradient(135deg, rgba(45,97,56,0.2), rgba(212,130,10,0.1))",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div>
              <h3 className="font-serif text-2xl text-white font-semibold mb-1">Stay Updated with Agriyana</h3>
              <p className="text-white/50 text-sm">Get seasonal farm news, special packages & event updates.</p>
            </div>
            <form
              className="flex items-center gap-3 w-full md:w-auto"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Newsletter signup"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 md:w-64 px-4 py-3 rounded-xl text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#fff",
                }}
                aria-label="Email address for newsletter"
                suppressHydrationWarning
              />
              <button
                type="submit"
                className="btn btn-gold whitespace-nowrap text-sm py-3 px-6 font-bold"
                suppressHydrationWarning
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── Main Footer Content ──────────────────────────────────────── */}
      <div className="container-site py-16 md:py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Col 1 — Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6 group" aria-label={`${SITE_NAME} home`}>
              <span
                className="w-11 h-11 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform"
                style={{ background: "linear-gradient(135deg, #2d6138, #1b3d1e)", boxShadow: "0 4px 16px rgba(45,97,56,0.4)" }}
              >
                <svg
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-white"
                >
                  <path
                    d="M 50 12 L 15 88 L 32 88 L 50 48 L 68 88 L 85 88 L 50 12 Z"
                    fill="currentColor"
                  />
                  <path
                    d="M 36 68 L 64 68 L 50 38 Z"
                    fill="#071209"
                  />
                  <rect x="34" y="66" width="32" height="6" fill="currentColor" rx="1" />
                </svg>
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-serif font-bold text-2xl text-white">{SITE_NAME}</span>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#93c49e] mt-1">Roots To Routes. Go!</span>
              </div>
            </Link>

            <p className="text-white/40 text-xs leading-relaxed mb-6">{SITE_DESCRIPTION}</p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {SOCIAL.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-250 hover:scale-110 group/social"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Destinations */}
          <nav aria-label="Footer destinations">
            <h3 className="text-white/90 text-xs font-bold uppercase tracking-[0.18em] mb-6 flex items-center gap-2">
              <span className="w-4 h-px" style={{ background: "linear-gradient(to right, #2d6138, #d4820a)" }} />
              Our 7 Destinations
            </h3>
            <ul className="space-y-3" role="list">
              {FARMS.map((farm) => (
                <li key={farm.slug}>
                  <Link
                    href={`/farms/${farm.slug}`}
                    className="text-white/40 hover:text-[#93c49e] text-xs transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#2d6138] group-hover:bg-[#d4820a] transition-colors" />
                    <span>{farm.name}</span>
                    <span className="text-white/20 text-[10px]">({farm.identity})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 — Experiences */}
          <nav aria-label="Footer experiences">
            <h3 className="text-white/90 text-xs font-bold uppercase tracking-[0.18em] mb-6 flex items-center gap-2">
              <span className="w-4 h-px" style={{ background: "linear-gradient(to right, #2d6138, #d4820a)" }} />
              Experiences & Stays
            </h3>
            <ul className="space-y-3 text-xs" role="list">
              {EXPERIENCE_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-white/40 hover:text-[#93c49e] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#2d6138] group-hover:bg-[#d4820a] transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 text-[#d4820a] font-bold hover:text-[#f0bc60] transition-colors text-xs"
                >
                  ✦ Book Experience Online →
                </Link>
              </li>
            </ul>
          </nav>

          {/* Col 4 — Contact */}
          <div>
            <h3 className="text-white/90 text-xs font-bold uppercase tracking-[0.18em] mb-6 flex items-center gap-2">
              <span className="w-4 h-px" style={{ background: "linear-gradient(to right, #2d6138, #d4820a)" }} />
              Tourism Desk
            </h3>
            <ul className="space-y-5 text-xs" role="list">
              <li className="flex items-start gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: "rgba(45,97,56,0.2)", border: "1px solid rgba(45,97,56,0.3)" }}
                >
                  <MapPin className="w-3.5 h-3.5 text-[#93c49e]" />
                </div>
                <span className="text-white/40 leading-relaxed">
                  Agriyana Tourism Sanctuary,<br />Mysuru-Ooty Highway, Karnataka — 570008
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(45,97,56,0.2)", border: "1px solid rgba(45,97,56,0.3)" }}
                >
                  <Phone className="w-3.5 h-3.5 text-[#93c49e]" />
                </div>
                <a href="tel:+919845012345" className="text-white/40 hover:text-[#93c49e] transition-colors">
                  +91 98450 12345
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(45,97,56,0.2)", border: "1px solid rgba(45,97,56,0.3)" }}
                >
                  <Mail className="w-3.5 h-3.5 text-[#93c49e]" />
                </div>
                <a href="mailto:hello@agriyana.in" className="text-white/40 hover:text-[#93c49e] transition-colors">
                  hello@agriyana.in
                </a>
              </li>
            </ul>

            <Link
              href="/book"
              className="btn btn-gold mt-8 text-xs font-bold uppercase tracking-wider py-3 px-6 w-full justify-center"
            >
              Book an Experience
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ────────────────────────────────────────────────── */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="container-site flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
          <p className="text-white/25 text-xs">
            © {year} {SITE_NAME} Agri Tourism Network. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/25">
            <Link href="/privacy-policy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
