"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, Users, ArrowRight, Star } from "lucide-react";
import { FARMS } from "@/lib/farms";

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="section-padding bg-[#fefcf7]">
      <div className="container-site">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label mb-3">Popular Experiences</span>
          <h2 className="display-heading mb-4">
            Curated Farm Activities & Stays
          </h2>
          <p className="text-[#6b7280] text-[#6b7280]">
            From sunrise walks to fruit harvesting, pottery, and river coracle rides.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FARMS.slice(0, 3).map((farm) => {
            const pkg = farm.packages[0];
            return (
              <div key={farm.id} className="card bg-white rounded-3xl overflow-hidden border border-[#f0e8d8] flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3]">
                    <Image src={farm.coverImage} alt={farm.name} fill className="object-cover" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#2d6138] text-white">
                        {farm.identity}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">{farm.name}</h3>
                    <p className="text-xs text-[#6b7280] mb-4">{farm.description}</p>
                    <div className="text-lg font-bold text-[#2d6138]">{pkg?.price} <span className="text-xs text-stone-500">{pkg?.priceNote}</span></div>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <Link href={`/farms/${farm.slug}`} className="btn btn-outline w-full text-center text-xs font-bold">
                    View Farm Details
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
