import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Utensils, Compass, ArrowRight, CheckCircle2 } from "lucide-react";
import { FARMS } from "@/lib/farms";

export const metadata: Metadata = {
  title: "Agri Tourism Day Visit Packages | Agriyana",
  description: "Experience 1-day curated farm outings near Mysuru. Open-air tractor rides, organic fruit picking, traditional woodfire lunch, and village games.",
};

export default function DayVisitsPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      <section className="section-padding bg-[#122214] text-white text-center">
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            1-Day Countryside Outings
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            Farm Day Visit Experiences
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Escape the city for a rejuvenating day in nature. Includes welcome drinks, guided orchard walks, interactive farm activities, woodfire organic thali lunch, and high tea.
          </p>
        </div>
      </section>

      <section className="section-padding container-site">
        <h2 className="font-serif text-3xl font-bold text-[#122214] mb-8 text-center">
          Select Your Day Visit Destination
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FARMS.map((farm) => {
            const dayPkg = farm.packages[0];
            return (
              <div
                key={farm.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#f0e8d8] shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full">
                    <Image src={farm.coverImage} alt={farm.name} fill className="object-cover" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-[#122214]">
                        {farm.name}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-[#122214] mb-2">
                      {dayPkg?.name || "Day Visit Pass"}
                    </h3>
                    <div className="text-2xl font-extrabold text-[#2d6138] mb-4">
                      {dayPkg?.price} <span className="text-xs font-normal text-stone-500">{dayPkg?.priceNote}</span>
                    </div>

                    <ul className="space-y-2 text-xs text-stone-600 mb-6">
                      {dayPkg?.includes.map((inc) => (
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
                    href={`/book?farm=${farm.slug}&package=${dayPkg?.id}`}
                    className="btn btn-terra w-full text-center text-xs font-bold uppercase tracking-wider py-3"
                  >
                    Book Day Pass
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
