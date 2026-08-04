"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, MapPin, Leaf } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/constants";
import { FARMS } from "@/lib/farms";
import { motion, AnimatePresence } from "framer-motion";

function AgriLogo({ scrolled }: { scrolled: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE_NAME} — Home`}
      className="flex items-center gap-3 group shrink-0"
    >
      {/* Official Geometric 'A' Emblem */}
      <div
        className="relative w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-400 group-hover:scale-105 overflow-hidden"
        style={{
          background: scrolled
            ? "linear-gradient(135deg, #2d6138, #1b3d1e)"
            : "rgba(255,255,255,0.12)",
          border: scrolled ? "none" : "1px solid rgba(255,255,255,0.25)",
          backdropFilter: !scrolled ? "blur(12px)" : undefined,
          boxShadow: scrolled ? "0 4px 16px rgba(45,97,56,0.4)" : "none",
        }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 transition-colors"
          style={{ color: scrolled ? "#fff" : "#93c49e" }}
        >
          {/* Geometric 'A' logo shape */}
          <path
            d="M 50 12 L 15 88 L 32 88 L 50 48 L 68 88 L 85 88 L 50 12 Z"
            fill="currentColor"
          />
          <path
            d="M 36 68 L 64 68 L 50 38 Z"
            fill={scrolled ? "#1b3d1e" : "#071209"}
          />
          <rect x="34" y="66" width="32" height="6" fill="currentColor" rx="1" />
        </svg>
      </div>

      {/* Text */}
      <div className="flex flex-col leading-none">
        <span
          className="font-serif font-bold text-xl tracking-tight transition-colors duration-300"
          style={{ color: scrolled ? "#0d1f0e" : "#fff", textShadow: !scrolled ? "0 1px 8px rgba(0,0,0,0.3)" : "none" }}
        >
          {SITE_NAME}
        </span>
        <span
          className="text-[8.5px] font-bold tracking-[0.2em] uppercase transition-colors duration-300 mt-1"
          style={{ color: scrolled ? "#d4820a" : "rgba(240,188,96,0.9)" }}
        >
          Roots To Routes. Go!
        </span>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [destDropdown, setDestDropdown] = useState(false);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 50);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    setScrollProgress(max > 0 ? (y / max) * 100 : 0);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(254, 252, 247, 0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(24px) saturate(180%)" : undefined,
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.06)" : "none",
        borderBottom: scrolled ? "1px solid rgba(236,220,191,0.6)" : "none",
      }}
    >
      {/* Scroll progress bar */}
      <div
        className="absolute bottom-0 left-0 h-[2px] transition-all duration-100"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, #2d6138, #d4820a)",
          opacity: scrolled ? 1 : 0,
        }}
        aria-hidden="true"
      />

      <nav
        aria-label="Main navigation"
        className="container-site flex items-center justify-between h-[72px]"
      >
        <AgriLogo scrolled={scrolled} />

        {/* Desktop Nav */}
        <ul className="hidden xl:flex items-center gap-0.5" role="list">
          {NAV_LINKS.map((link) => {
            if (link.href === "/farms") {
              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setDestDropdown(true)}
                  onMouseLeave={() => setDestDropdown(false)}
                >
                  <Link
                    href="/farms"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-200"
                    style={{
                      color: isActive("/farms")
                        ? "#2d6138"
                        : scrolled ? "#374151" : "rgba(255,255,255,0.92)",
                      background: isActive("/farms")
                        ? "#eaf4ec"
                        : destDropdown
                        ? scrolled ? "rgba(234,244,236,0.8)" : "rgba(255,255,255,0.12)"
                        : "transparent",
                    }}
                  >
                    {link.label}
                    <ChevronDown
                      className="w-3.5 h-3.5 transition-transform duration-200"
                      style={{ transform: destDropdown ? "rotate(180deg)" : "none" }}
                    />
                  </Link>

                  <AnimatePresence>
                    {destDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute top-full left-0 w-80 rounded-2xl p-3 z-50"
                        style={{
                          background: "rgba(254,252,247,0.98)",
                          backdropFilter: "blur(24px)",
                          boxShadow: "0 20px 60px rgba(0,0,0,0.12), 0 4px 20px rgba(0,0,0,0.06)",
                          border: "1px solid rgba(236,220,191,0.8)",
                          marginTop: "8px",
                        }}
                      >
                        <div className="px-3 py-2 text-[9px] font-bold tracking-[0.2em] text-[#d4820a] uppercase border-b border-[#f5ecda] mb-2">
                          Our 7 Farm Havens
                        </div>
                        <div className="grid grid-cols-1 gap-0.5">
                          {FARMS.map((farm) => (
                            <Link
                              key={farm.slug}
                              href={`/farms/${farm.slug}`}
                              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eaf4ec] transition-colors group/item"
                            >
                              <div>
                                <div className="text-xs font-bold text-[#0d1f0e] group-hover/item:text-[#2d6138] transition-colors">
                                  {farm.name}
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-[#6b7280] mt-0.5">
                                  <MapPin className="w-2.5 h-2.5" />
                                  {farm.identity}
                                </div>
                              </div>
                              <span
                                className="text-[#d4820a] text-xs font-bold opacity-0 group-hover/item:opacity-100 transition-all translate-x-1 group-hover/item:translate-x-0"
                              >
                                →
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 pt-2 border-t border-[#f5ecda]">
                          <Link
                            href="/farms"
                            className="flex items-center justify-center gap-2 py-2 text-[11px] font-bold text-[#2d6138] hover:text-[#d4820a] transition-colors tracking-wider uppercase"
                          >
                            View All Destinations →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative px-3.5 py-2 rounded-xl text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-200 block group"
                  style={{
                    color: isActive(link.href)
                      ? "#2d6138"
                      : scrolled ? "#374151" : "rgba(255,255,255,0.92)",
                    background: isActive(link.href)
                      ? "#eaf4ec"
                      : "transparent",
                  }}
                >
                  {link.label}
                  {/* Active underline */}
                  <span
                    className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full transition-all duration-300"
                    style={{
                      background: "linear-gradient(90deg, #2d6138, #d4820a)",
                      transform: isActive(link.href) ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "left",
                    }}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <div className="hidden xl:flex items-center gap-3">
          <Link
            href="/book"
            className="btn text-[11px] uppercase tracking-[0.12em] font-bold py-2.5 px-6"
            style={{
              background: scrolled
                ? "linear-gradient(135deg, #b35e1a, #6b3200)"
                : "rgba(255,255,255,0.95)",
              color: scrolled ? "#fff" : "#0d1f0e",
              boxShadow: scrolled
                ? "0 4px 16px rgba(179,94,26,0.35)"
                : "0 4px 16px rgba(0,0,0,0.12)",
              border: "2px solid transparent",
            }}
          >
            Book Experience
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          id="mobile-menu-toggle"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((v) => !v)}
          className="xl:hidden p-2.5 rounded-xl transition-all"
          style={{
            color: scrolled ? "#0d1f0e" : "#fff",
            background: isOpen
              ? scrolled ? "#eaf4ec" : "rgba(255,255,255,0.15)"
              : "transparent",
          }}
          suppressHydrationWarning
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isOpen ? "close" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.div>
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="xl:hidden overflow-hidden"
            style={{
              background: "rgba(254,252,247,0.98)",
              backdropFilter: "blur(24px)",
              borderTop: "1px solid rgba(236,220,191,0.6)",
            }}
          >
            <div className="container-site py-4 space-y-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between py-3 px-4 rounded-xl text-sm font-medium transition-all"
                    style={{
                      color: isActive(link.href) ? "#2d6138" : "#374151",
                      background: isActive(link.href) ? "#eaf4ec" : "transparent",
                    }}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span className="text-[#d4820a] text-xs font-bold">●</span>
                    )}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-3 pb-2 border-t border-[#f5ecda] mt-2">
                <Link
                  href="/book"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-terra w-full justify-center text-sm font-bold uppercase tracking-wider py-3"
                >
                  Book Your Farm Experience
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
