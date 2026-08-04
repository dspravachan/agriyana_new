import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bed, Star, CheckCircle2, ArrowRight } from "lucide-react";
import { FARMS } from "@/lib/farms";

export const metadata: Metadata = {
  title: "Luxury Eco Farm Stays & Cottages | Agriyana",
  description: "Stay in heritage terracotta villas, riverbank chalets, and eco-lodges across Mysuru. Stargazing, campfire BBQs, and organic gourmet dining included.",
};

export default function FarmStaysPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      <section className="section-padding bg-[#122214] text-white text-center">
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Eco-Luxury Accommodations
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            Curated Farm Stays & Villas
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Wake up to birdsong, morning mist, and fresh farm milk. Our eco-cottages seamlessly combine traditional Karnataka aesthetics with premium modern amenities.
          </p>
        </div>
      </section>

      <section className="section-padding container-site">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FARMS.map((farm) => {
            const stayPkg = farm.packages.find((p) => p.id.includes("stay")) || farm.packages[1] || farm.packages[0];
            return (
              <div
                key={farm.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#f0e8d8] shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full">
                    <Image src={farm.galleryImages[0]?.src || farm.coverImage} alt={farm.name} fill className="object-cover" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#b35e1a] text-white">
                        {farm.name}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-bold text-[#122214] mb-2">
                      {stayPkg?.name}
                    </h3>
                    <div className="text-2xl font-extrabold text-[#2d6138] mb-4">
                      {stayPkg?.price} <span className="text-xs font-normal text-stone-500">{stayPkg?.priceNote}</span>
                    </div>

                    <p className="text-xs text-stone-600 mb-4">{stayPkg?.description}</p>

                    <ul className="space-y-2 text-xs text-stone-600 mb-6">
                      {stayPkg?.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#2d6138]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={`/book?farm=${farm.slug}&package=${stayPkg?.id}`}
                    className="btn btn-terra w-full text-center text-xs font-bold uppercase tracking-wider py-3"
                  >
                    Reserve Villa / Cottage
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
