import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageSquare, ArrowRight } from "lucide-react";
import { SITE_NAME, SOCIAL_LINKS } from "@/constants";

export const metadata: Metadata = {
  title: `Contact Us | ${SITE_NAME} Agri Tourism`,
  description: "Get in touch with Agriyana for farm bookings, day visit inquiries, school tours, or corporate retreat reservations.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      {/* Header */}
      <section className="section-padding bg-[#122214] text-white text-center">
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            We&apos;re Here To Assist You
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Have questions about farm stays, day packages, group bookings, or directions? Our team is available 7 days a week.
          </p>
        </div>
      </section>

      <section className="section-padding container-site">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="p-8 rounded-3xl bg-white border border-[#f0e8d8] shadow-md space-y-6">
              <h2 className="font-serif text-2xl font-bold text-[#122214]">
                Central Tourism Desk
              </h2>

              <div className="space-y-4 text-sm text-[#374151]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#2d6138] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#122214]">Headquarters</strong>
                    <span>Agriyana Eco Enclave, Mysuru-Ooty Highway, Karnataka 570008</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#2d6138] shrink-0" />
                  <div>
                    <strong className="block text-[#122214]">Phone / WhatsApp</strong>
                    <a href="tel:+919845012345" className="hover:underline text-[#2d6138]">
                      +91 98450 12345
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#2d6138] shrink-0" />
                  <div>
                    <strong className="block text-[#122214]">Email Desk</strong>
                    <a href="mailto:hello@agriyana.in" className="hover:underline text-[#2d6138]">
                      hello@agriyana.in
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#2d6138] shrink-0" />
                  <div>
                    <strong className="block text-[#122214]">Operating Hours</strong>
                    <span>Mon – Sun: 08:00 AM – 08:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-[#edf7ef] border border-[#9dcea8]">
              <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">
                Need Fast Booking?
              </h3>
              <p className="text-xs text-[#374151] leading-relaxed mb-4">
                Use our automated multi-step booking wizard for instant farm slot reservation.
              </p>
              <Link href="/book" className="btn btn-terra w-full text-center text-xs font-bold uppercase tracking-wider py-3">
                Book Experience Online
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 sm:p-12 rounded-3xl border border-[#f0e8d8] shadow-xl">
            <h2 className="font-serif text-3xl font-bold text-[#122214] mb-2">
              Send Us A Message
            </h2>
            <p className="text-xs text-[#6b7280] mb-8">
              Fill out the form below and our farm experience concierge will respond within 2 hours.
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Hegde"
                    className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138]"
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
                    className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138]"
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
                  className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                  Inquiry Type
                </label>
                <select className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138] bg-white">
                  <option>Day Visit Reservation</option>
                  <option>Overnight Cottage Stay</option>
                  <option>Corporate Team Outing</option>
                  <option>School Educational Tour</option>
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
                  placeholder="Tell us about your planned visit date, group size, or questions..."
                  className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138]"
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
          </div>
        </div>
      </section>
    </div>
  );
}
