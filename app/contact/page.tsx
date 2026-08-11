"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight, Globe, MessageCircle } from "lucide-react";
import { SITE_NAME, CONTACT, SOCIAL_LINKS } from "@/constants";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">

      {/* ── Header ──────────────────────────────────────────────────── */}
      <section
        className="section-padding text-white text-center relative overflow-hidden"
        style={{ background: "linear-gradient(to bottom, #071209, #122214)" }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] opacity-20"
            style={{ background: "radial-gradient(ellipse, #2d6138, transparent)", top: "-40px", filter: "blur(50px)" }} />
        </div>
        <div className="container-site max-w-3xl relative">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-white mb-6">
            We&apos;re Here To Help You
          </h1>
          <p className="text-white/70 text-base font-light leading-relaxed">
            Reach out to our team for farm bookings, day visit enquiries, group reservations,
            educational tours, or corporate programmes.
          </p>
        </div>
      </section>

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <section className="section-padding container-site">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* ── Left: Contact Details ─────────────────────────────── */}
          <div className="space-y-6">

            {/* Registered Office */}
            <div className="p-7 rounded-3xl bg-white border border-[#f0e8d8] shadow-md">
              <h2 className="font-serif text-lg font-bold text-[#122214] mb-5">
                Registered Office
              </h2>
              <div className="flex items-start gap-3 text-sm text-[#374151]">
                <MapPin className="w-5 h-5 text-[#2d6138] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#122214] mb-1">Agriyana Tourism Private Limited</strong>
                  <span className="leading-relaxed">{CONTACT.registeredAddress}</span>
                </div>
              </div>
              <div className="mt-5 pt-5 border-t border-[#f0e8d8] flex items-center gap-3 text-sm">
                <Globe className="w-5 h-5 text-[#2d6138] shrink-0" />
                <a href="https://www.agriyana.com" target="_blank" rel="noopener noreferrer"
                  className="text-[#2d6138] font-semibold hover:underline">
                  {CONTACT.website}
                </a>
              </div>
            </div>

            {/* CEO */}
            <div className="p-7 rounded-3xl bg-white border border-[#f0e8d8] shadow-md">
              <span className="text-[#2d6138] text-xs font-bold uppercase tracking-widest block mb-4">
                Chief Executive Officer
              </span>
              <h3 className="font-bold text-[#122214] text-base mb-4">{CONTACT.ceo.name}</h3>
              <div className="space-y-3 text-sm text-[#374151]">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#2d6138] shrink-0" />
                  <a href={`tel:${CONTACT.ceo.mobile.replace(/\s/g, "")}`}
                    className="hover:text-[#2d6138] transition-colors font-medium">
                    {CONTACT.ceo.mobile}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#2d6138] shrink-0" />
                  <a href={`mailto:${CONTACT.ceo.email}`}
                    className="hover:text-[#2d6138] transition-colors font-medium break-all">
                    {CONTACT.ceo.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#2d6138] shrink-0" />
                  <a href={`https://wa.me/${CONTACT.ceo.mobile.replace(/[^0-9]/g, "")}`}
                    target="_blank" rel="noopener noreferrer"
                    className="hover:text-[#2d6138] transition-colors font-medium text-[#6b7280]">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* MD */}
            <div className="p-7 rounded-3xl bg-white border border-[#f0e8d8] shadow-md">
              <span className="text-[#d4820a] text-xs font-bold uppercase tracking-widest block mb-4">
                Managing Director
              </span>
              <h3 className="font-bold text-[#122214] text-base mb-4">{CONTACT.md.name}</h3>
              <div className="space-y-3 text-sm text-[#374151]">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#d4820a] shrink-0" />
                  <a href={`tel:${CONTACT.md.mobile.replace(/\s/g, "")}`}
                    className="hover:text-[#d4820a] transition-colors font-medium">
                    {CONTACT.md.mobile}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#d4820a] shrink-0" />
                  <a href={`mailto:${CONTACT.md.email}`}
                    className="hover:text-[#d4820a] transition-colors font-medium break-all">
                    {CONTACT.md.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#d4820a] shrink-0" />
                  <a href={`https://wa.me/${CONTACT.md.mobile.replace(/[^0-9]/g, "")}`}
                    target="_blank" rel="noopener noreferrer"
                    className="hover:text-[#d4820a] transition-colors font-medium text-[#6b7280]">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Book CTA */}
            <div className="p-7 rounded-3xl bg-[#edf7ef] border border-[#9dcea8]">
              <h3 className="font-serif text-lg font-bold text-[#122214] mb-2">
                Ready to Book?
              </h3>
              <p className="text-xs text-[#374151] leading-relaxed mb-4">
                Use our step-by-step booking wizard to reserve your farm experience online.
              </p>
              <Link href="/book" className="btn btn-terra w-full justify-center text-xs font-bold uppercase tracking-wider py-3">
                Book Experience Online
              </Link>
            </div>

            {/* Social Media Links & Logos */}
            <div className="p-7 rounded-3xl bg-white border border-[#f0e8d8] shadow-md">
              <h3 className="font-serif text-lg font-bold text-[#122214] mb-3">
                Follow Agriyana
              </h3>
              <p className="text-xs text-[#6b7280] leading-relaxed mb-4">
                Connect with us on social media for photos, videos, and story updates.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Agriyana Tourism on Facebook"
                  className="w-10 h-10 rounded-xl bg-[#f0f4fd] text-[#1877F2] flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Agriyana Tourism on Instagram"
                  className="w-10 h-10 rounded-xl bg-[#fdf0f2] text-[#E4405F] flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  title="Agriyana Tourism on YouTube"
                  className="w-10 h-10 rounded-xl bg-[#fdf0f0] text-[#FF0000] flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="Agriyana Tourism on WhatsApp"
                  className="w-10 h-10 rounded-xl bg-[#edf7ef] text-[#25D366] flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
                </a>
              </div>
            </div>
          </div>

          {/* ── Right: Contact Form ───────────────────────────────── */}
          <div className="lg:col-span-2 bg-white p-8 sm:p-12 rounded-3xl border border-[#f0e8d8] shadow-xl">
            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#edf7ef] text-[#2d6138] flex items-center justify-center mx-auto">
                  <ArrowRight className="w-8 h-8" />
                </div>
                <h2 className="font-serif text-2xl text-[#122214]">Message Sent!</h2>
                <p className="text-sm text-[#6b7280] max-w-sm mx-auto">
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn btn-outline text-xs font-bold uppercase tracking-wider py-3 px-6"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-3xl font-bold text-[#122214] mb-2">
                  Send Us a Message
                </h2>
                <p className="text-xs text-[#6b7280] mb-8">
                  Our team will respond to your enquiry as soon as possible.
                </p>

                <form
                  className="space-y-6"
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Hegde"
                        className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98450 00000"
                        className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="ramesh@example.com"
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                      Enquiry Type
                    </label>
                    <select className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138] focus:outline-none bg-white">
                      <option>Day Visit Reservation</option>
                      <option>Overnight Farm Stay</option>
                      <option>School Educational Tour</option>
                      <option>College Farm Visit</option>
                      <option>Corporate Team Outing</option>
                      <option>Family Farm Visit</option>
                      <option>Training Programme</option>
                      <option>Franchise / Partnership Enquiry</option>
                      <option>General Question</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your planned visit, group size, or any questions you have..."
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary text-xs font-bold uppercase tracking-wider py-4 px-8"
                  >
                    Send Message
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
