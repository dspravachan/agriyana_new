import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { FARMS } from "@/lib/farms";
import { SITE_NAME } from "@/constants";

export const metadata: Metadata = {
  title: `Our Farm Destinations | ${SITE_NAME} Agri Tourism`,
  description: "Explore Agriyana's two curated agri-tourism destinations near Mysuru, Karnataka — Disha Farm and Archana Farm. Authentic farm experiences for families, schools, and corporates.",
};

export default function FarmsListingPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      {/* Header Banner */}
      <section className="section-padding bg-[#122214] text-white">
        <div className="container-site text-center max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Our Destinations
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            Two Curated Farm Destinations
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Agriyana operates two authentic agri-tourism destinations near Mysuru, Karnataka.
            Disha Farm is our primary destination and Archana Farm is our signature retreat.
          </p>
        </div>
      </section>

      {/* Farm Cards — centred 2-column */}
      <section className="section-padding container-site">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
                    className="object-cover hover:scale-105 transition-transform duration-500"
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
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2d6138]" />
                    <span>Verified</span>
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
                      <span key={act.id} className="px-2.5 py-1 rounded-lg bg-[#edf7ef] text-[#2d6138] text-[11px] font-medium flex items-center gap-1">
                        <span>•</span>
                        <span>{act.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[#f0e8d8] flex items-center justify-between mt-auto">
                <span className="text-xs text-[#6b7280] italic">
                  Contact us for visit details
                </span>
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
