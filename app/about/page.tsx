import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, Target, Eye, Heart, ShieldCheck, Sprout } from "lucide-react";
import { SITE_NAME } from "@/constants";

export const metadata: Metadata = {
  title: `About Us — Mission & Vision | ${SITE_NAME} Agri Tourism`,
  description: "Learn about Agriyana's mission to reconnect people with nature through authentic farm experiences while empowering rural communities across Karnataka.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      {/* Hero Banner */}
      <section className="section-padding bg-[#122214] text-white text-center">
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Our Purpose & Philosophy
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            Redefining Travel Through Agriculture
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Agriyana was founded with a singular purpose: to bridge the gap between urban life and rural agrarian heritage through curated, sustainable, and luxury farm experiences.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding container-site">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Box */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#f0e8d8] shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#edf7ef] text-[#2d6138] flex items-center justify-center mb-6">
                <Target className="w-8 h-8" />
              </div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#b35e1a] block mb-2">
                Our Core Mission
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#122214] mb-4">
                Empowering Rural Communities Through Nature Immersion
              </h2>
              <p className="text-[#374151] text-base leading-relaxed font-light">
                Reconnect people with nature through authentic farm experiences while empowering rural farming communities with sustainable livelihoods, organic agricultural education, and cultural preservation.
              </p>
            </div>
          </div>

          {/* Vision Box */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#122214] text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-white/10 text-[#9dcea8] flex items-center justify-center mb-6">
                <Eye className="w-8 h-8" />
              </div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#9dcea8] block mb-2">
                Our Ambition
              </span>
              <h2 className="font-serif text-3xl font-normal text-white mb-4">
                India's Leading Premium Agri Tourism Network
              </h2>
              <p className="text-white/80 text-base leading-relaxed font-light">
                Become India's leading premium agri tourism destination network—setting the benchmark for eco-luxury hospitality, organic farming excellence, and regenerative rural tourism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-[#f4f7ed]">
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-label mb-3">Guiding Principles</span>
            <h2 className="display-heading mb-4">The Pillars of Agriyana</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-[#e5e0d5] text-center">
              <Sprout className="w-10 h-10 text-[#2d6138] mx-auto mb-4" />
              <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">100% Organic Living</h3>
              <p className="text-xs text-[#6b7280] leading-relaxed">
                Zero chemical pesticides or synthetic fertilizers across all our 500+ acres of farmland.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#e5e0d5] text-center">
              <Heart className="w-10 h-10 text-[#b35e1a] mx-auto mb-4" />
              <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">Authentic Hospitality</h3>
              <p className="text-xs text-[#6b7280] leading-relaxed">
                Warm, genuine Karnataka village warmth combined with Aman-inspired eco-resort comfort.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#e5e0d5] text-center">
              <ShieldCheck className="w-10 h-10 text-[#2d6138] mx-auto mb-4" />
              <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">Community Empowerment</h3>
              <p className="text-xs text-[#6b7280] leading-relaxed">
                Direct economic benefit to local farming families, artisans, cooks, and village guides.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding container-site text-center">
        <div className="p-12 rounded-3xl gradient-terra text-white">
          <h2 className="font-serif text-4xl font-normal mb-4 text-white">Experience Agriyana Firsthand</h2>
          <p className="text-white/85 text-sm max-w-lg mx-auto mb-8">
            Join thousands of travelers who have rediscovered the tranquility of Indian farm life.
          </p>
          <Link href="/farms" className="btn bg-white text-[#122214] font-bold text-xs uppercase tracking-wider py-4 px-8">
            Explore Destinations
          </Link>
        </div>
      </section>
    </div>
  );
}
