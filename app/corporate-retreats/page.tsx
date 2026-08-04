import type { Metadata } from "next";
import Link from "next/link";
import { Users, Flame, Compass, ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_NAME } from "@/constants";

export const metadata: Metadata = {
  title: `Corporate Team Outings & Offsites | ${SITE_NAME}`,
  description: "Recharge your team in nature. Mud volleyball arenas, wilderness camping, fireside acoustic sessions, and high-energy offsite activities near Mysuru.",
};

export default function CorporateRetreatsPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      <section className="section-padding bg-[#122214] text-white text-center">
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Team Bonding & Offsites
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            Corporate Offsites & Retreats
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Break away from virtual meetings and office walls. Dynamic team building games, mud kabaddi, stream hikes, fireside BBQs, and eco-villa conference setups.
          </p>
        </div>
      </section>

      <section className="section-padding container-site">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#f0e8d8] text-center shadow-md">
              <Users className="w-10 h-10 text-[#2d6138] mx-auto mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#122214]">Team Bonding</h3>
              <p className="text-xs text-stone-600 mt-2">Mud games, rope obstacles & coracle races.</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#f0e8d8] text-center shadow-md">
              <Flame className="w-10 h-10 text-[#b35e1a] mx-auto mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#122214]">Campfire & BBQ</h3>
              <p className="text-xs text-stone-600 mt-2">Starlight acoustic music and grilled delicacies.</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#f0e8d8] text-center shadow-md">
              <Compass className="w-10 h-10 text-[#2d6138] mx-auto mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#122214]">Full AV Facilities</h3>
              <p className="text-xs text-stone-600 mt-2">Outdoor project setups, Wi-Fi & sound systems.</p>
            </div>
          </div>

          <div className="p-10 rounded-3xl bg-[#122214] text-white text-center space-y-6 shadow-2xl">
            <h2 className="font-serif text-3xl font-normal text-white">
              Host Your Next Corporate Offsite
            </h2>
            <p className="text-white/80 text-sm max-w-xl mx-auto">
              Custom packages available for teams from 10 to 200+ employees with day outings or multi-day tent camping stays.
            </p>
            <Link href="/contact" className="btn btn-terra text-xs font-bold uppercase tracking-wider py-3.5 px-8">
              Get Custom Offsite Proposal
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
