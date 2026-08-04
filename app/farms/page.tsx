import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, ArrowRight } from "lucide-react";
import { FARMS } from "@/lib/farms";
import { SITE_NAME } from "@/constants";

export const metadata: Metadata = {
  title: `Explore Farm Destinations | ${SITE_NAME} Agri Tourism`,
  description: "Browse 7 luxury agri tourism farm destinations across Mysuru and Karnataka. Riverside, hilltop, organic living, heritage, and wellness sanctuaries.",
};

export default function FarmsListingPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      {/* Header Banner */}
      <section className="section-padding bg-[#122214] text-white">
        <div className="container-site text-center max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Our Destination Network
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            Explore 7 Farm Destinations
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Discover our collection of curated organic havens across Karnataka. Each destination offers its own unique identity, activities, and eco-cottages.
          </p>
        </div>
      </section>

      {/* Farm Cards */}
      <section className="section-padding container-site">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FARMS.map((farm) => (
            <article
              key={farm.id}
              className="card bg-white rounded-3xl overflow-hidden border border-[#f0e8d8] hover:border-[#2d6138] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={farm.coverImage}
                    alt={farm.coverImageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-md"
                      style={{ backgroundColor: farm.accentColor }}
                    >
                      {farm.identity}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-bold text-[#122214]">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="font-serif text-2xl font-bold text-[#122214] mb-1">
                    {farm.name}
                  </h2>
                  <div className="flex items-center gap-1 text-xs text-[#2d6138] font-semibold mb-3">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{farm.location.district} • {farm.location.distanceFromMysuru}</span>
                  </div>
                  <p className="text-xs text-[#6b7280] leading-relaxed line-clamp-3 mb-4">
                    {farm.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {farm.activities.slice(0, 3).map((act) => (
                      <span key={act.id} className="px-2.5 py-1 rounded-lg bg-[#edf7ef] text-[#2d6138] text-[11px] font-medium">
                        {act.emoji} {act.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[#f0e8d8] flex items-center justify-between mt-auto">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#6b7280] block">Day Visit</span>
                  <span className="text-lg font-bold text-[#122214]">{farm.packages[0]?.price}</span>
                </div>
                <Link
                  href={`/farms/${farm.slug}`}
                  className="btn btn-primary text-xs font-bold py-2.5 px-5"
                >
                  Explore Farm
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
