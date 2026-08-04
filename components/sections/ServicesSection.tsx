"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FARMS } from "@/lib/farms";

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-[#f4f7ed]">
      <div className="container-site">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label mb-3">Farm Offerings</span>
          <h2 className="display-heading mb-4">
            Curated Tourism Services
          </h2>
          <p className="text-[#6b7280]">
            From day visit passes to eco-luxury cottage stays, school tours, and corporate team offsites.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/day-visits" className="card bg-white p-6 rounded-3xl border border-[#e5e0d5] hover:shadow-xl transition-all">
            <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">Day Visits</h3>
            <p className="text-xs text-[#6b7280] mb-4">Full day countryside outings with welcome drink, orchard tours & woodfire lunch.</p>
            <span className="text-xs font-bold text-[#2d6138] flex items-center gap-1">Explore Packages <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>

          <Link href="/farm-stays" className="card bg-white p-6 rounded-3xl border border-[#e5e0d5] hover:shadow-xl transition-all">
            <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">Farm Stays</h3>
            <p className="text-xs text-[#6b7280] mb-4">Eco-luxury cottages, heritage havelis, and riverfront chalets.</p>
            <span className="text-xs font-bold text-[#2d6138] flex items-center gap-1">View Villas <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>

          <Link href="/educational-tours" className="card bg-white p-6 rounded-3xl border border-[#e5e0d5] hover:shadow-xl transition-all">
            <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">School Tours</h3>
            <p className="text-xs text-[#6b7280] mb-4">Hands-on organic farming modules & student safety-certified outings.</p>
            <span className="text-xs font-bold text-[#2d6138] flex items-center gap-1">School Outings <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>

          <Link href="/corporate-retreats" className="card bg-white p-6 rounded-3xl border border-[#e5e0d5] hover:shadow-xl transition-all">
            <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">Corporate Offsites</h3>
            <p className="text-xs text-[#6b7280] mb-4">Mud volleyball, stream trekking, starlight campfire BBQs & team games.</p>
            <span className="text-xs font-bold text-[#2d6138] flex items-center gap-1">Team Retreats <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
