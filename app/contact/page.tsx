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
