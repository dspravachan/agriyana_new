import type { Metadata } from "next";
import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Mission — Agriyana Tourism",
  description:
    "Agriyana's mission: to foster collaboration among government agencies, industry partners, NGOs, educational institutions, farmers, and local communities to promote and strengthen agri-tourism throughout India.",
};

export default function MissionPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      <section
        className="section-padding text-white text-center"
        style={{ background: "linear-gradient(to bottom, #0a1a0a, #122214)" }}
      >
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Company Mission
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-white mb-6">
            Fostering Collaboration Across India&apos;s Agri-Tourism Sector
          </h1>
          <p className="text-white/70 text-base font-light leading-relaxed">
            To foster collaboration among government agencies, industry partners, NGOs,
            educational institutions, farmers, and local communities to promote and strengthen
            agri-tourism throughout India.
          </p>
        </div>
      </section>

      <section className="section-padding container-site max-w-4xl">

        {/* Mission statement card */}
        <div className="bg-[#122214] text-white p-10 rounded-3xl mb-10 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #9dcea8, transparent)" }} />
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
            <Compass className="w-6 h-6 text-[#9dcea8]" />
          </div>
          <h2 className="font-serif text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-white/80 text-base leading-relaxed">
            To foster collaboration among government agencies, industry partners, NGOs,
            educational institutions, farmers, and local communities to promote and strengthen
            agri-tourism throughout India.
          </p>
        </div>

        {/* Stakeholders */}
        <h2 className="font-serif text-2xl font-bold text-[#122214] mb-6 text-center">
          Who We Serve &amp; Connect
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
          {[
            { label: "Government Agencies", icon: "🏛️", desc: "Policy makers and regulatory bodies supporting agri-tourism development" },
            { label: "Industry Partners", icon: "🤝", desc: "Tourism operators, hospitality providers, and agri-business networks" },
            { label: "Farmers & Communities", icon: "👨‍🌾", desc: "Local farming families and rural village communities" },
            { label: "Educational Institutions", icon: "🎓", desc: "Schools, colleges, and research institutions engaged in agri-learning" },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#f0e8d8] rounded-2xl p-6 text-center shadow-sm">
              <span className="text-3xl mb-3 block">{s.icon}</span>
              <h3 className="font-bold text-[#122214] text-sm mb-2">{s.label}</h3>
              <p className="text-[#6b7280] text-xs leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/about" className="btn btn-primary text-xs font-bold uppercase tracking-wider py-4 px-8">
            Full Company Profile
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
