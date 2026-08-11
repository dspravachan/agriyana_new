"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { NAV_LINKS, SITE_NAME, SOCIAL_LINKS, SITE_DESCRIPTION, SITE_TAGLINE, CONTACT } from "@/constants";
import { FARMS } from "@/lib/farms";

const FacebookIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const YoutubeIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const WhatsappIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

const EXPERIENCE_LINKS = [
  { label: "Day Visit Packages", href: "/day-visits" },
  { label: "Heritage Farm Stays", href: "/farm-stays" },
  { label: "School Educational Tours", href: "/educational-tours" },
  { label: "Corporate Team Outings", href: "/corporate-retreats" },
  { label: "Photo & Video Gallery", href: "/gallery" },
];

const SOCIAL = [
  { href: SOCIAL_LINKS.instagram, icon: InstagramIcon, label: "Instagram", hoverColor: "hover:text-[#E4405F]" },
  { href: SOCIAL_LINKS.facebook, icon: FacebookIcon, label: "Facebook", hoverColor: "hover:text-[#1877F2]" },
  { href: SOCIAL_LINKS.youtube, icon: YoutubeIcon, label: "YouTube", hoverColor: "hover:text-[#FF0000]" },
  { href: SOCIAL_LINKS.whatsapp, icon: WhatsappIcon, label: "WhatsApp", hoverColor: "hover:text-[#25D366]" },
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
            <Link href="/" className="inline-flex mb-6 group" aria-label={`${SITE_NAME} home`}>
              <div className="transition-opacity duration-200 group-hover:opacity-80">
                {/* Official white logo — reads perfectly on dark footer */}
                <Image
                  src="/logo.png"
                  alt="Agriyana — Roots To Routes. Go!"
                  width={110}
                  height={45}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-white/40 text-xs leading-relaxed mb-2 italic">
              &ldquo;{SITE_TAGLINE}&rdquo;
            </p>
            <p className="text-white/30 text-xs leading-relaxed mb-6">{SITE_DESCRIPTION}</p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {SOCIAL.map(({ href, icon: Icon, label, hoverColor }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={`Agriyana on ${label}`}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-250 hover:scale-110 group/social ${hoverColor}`}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <Icon className="w-4 h-4 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Destinations */}
          <nav aria-label="Footer destinations">
            <h3 className="text-white/90 text-xs font-bold uppercase tracking-[0.18em] mb-6 flex items-center gap-2">
              <span className="w-4 h-px" style={{ background: "linear-gradient(to right, #2d6138, #d4820a)" }} />
              Our Destinations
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
                  {CONTACT.registeredAddress}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(45,97,56,0.2)", border: "1px solid rgba(45,97,56,0.3)" }}
                >
                  <Phone className="w-3.5 h-3.5 text-[#93c49e]" />
                </div>
                <div className="space-y-0.5">
                  <a href={`tel:${CONTACT.ceo.mobile.replace(/\s/g, "")}`} className="text-white/40 hover:text-[#93c49e] transition-colors block">
                    {CONTACT.ceo.mobile} (CEO)
                  </a>
                  <a href={`tel:${CONTACT.md.mobile.replace(/\s/g, "")}`} className="text-white/40 hover:text-[#93c49e] transition-colors block">
                    {CONTACT.md.mobile} (MD)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(45,97,56,0.2)", border: "1px solid rgba(45,97,56,0.3)" }}
                >
                  <Mail className="w-3.5 h-3.5 text-[#93c49e]" />
                </div>
                <div className="space-y-0.5">
                  <a href={`mailto:${CONTACT.ceo.email}`} className="text-white/40 hover:text-[#93c49e] transition-colors block">
                    {CONTACT.ceo.email}
                  </a>
                  <a href={`mailto:${CONTACT.md.email}`} className="text-white/40 hover:text-[#93c49e] transition-colors block">
                    {CONTACT.md.email}
                  </a>
                </div>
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
            © {year} Agriyana Tourism Private Limited. All rights reserved.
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
