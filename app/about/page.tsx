import type { Metadata } from "next";
import Link from "next/link";
import {
  Eye,
  Target,
  Users,
  Lightbulb,
  Handshake,
  TrendingUp,
  Leaf,
  School,
  Building2,
  Tractor,
  ShoppingBag,
  Bus,
  BookOpen,
  Stethoscope,
  MapPin,
  Globe,
} from "lucide-react";
import { SITE_NAME, SITE_TAGLINE, CONTACT } from "@/constants";
import TeamSection from "@/components/sections/TeamSection";

export const metadata: Metadata = {
  title: `About Us | ${SITE_NAME} Tourism Private Limited`,
  description:
    "Learn about Agriyana Tourism Private Limited — our mission, vision, objectives, and commitment to promoting India's rural heritage through authentic farm-based tourism experiences.",
};

const OBJECTIVES = [
  {
    id: "o1",
    number: "01",
    icon: TrendingUp,
    title: "Rural Employment Generation",
    body: "Create sustainable livelihood opportunities for farming communities and rural households through agri-tourism.",
    color: "#2d6138",
    bg: "#eaf4ec",
  },
  {
    id: "o2",
    number: "02",
    icon: Building2,
    title: "Integrated Development",
    body: "Promote convergence of Central and State Government schemes for comprehensive rural tourism development.",
    color: "#d4820a",
    bg: "#fef8ec",
  },
  {
    id: "o3",
    number: "03",
    icon: Handshake,
    title: "Stakeholder Collaboration",
    body: "Build strong partnerships among farmers, government bodies, NGOs, tourism operators, and educational institutions.",
    color: "#1e6091",
    bg: "#e8f4fc",
  },
  {
    id: "o4",
    number: "04",
    icon: Lightbulb,
    title: "Knowledge Sharing",
    body: "Encourage the exchange of best practices, innovations, and successful agri-tourism models across India.",
    color: "#6b3200",
    bg: "#fdf5eb",
  },
];

const ACTIVITIES = [
  { icon: Tractor,     label: "Farm-based tourism experiences" },
  { icon: Leaf,        label: "Traditional food and accommodation services" },
  { icon: MapPin,      label: "Guided farm visits — agriculture, horticulture, dairy, sericulture & allied activities" },
  { icon: Globe,       label: "Cultural festivals and rural heritage events" },
  { icon: ShoppingBag,label: "Exhibition and sale of local agricultural products, handicrafts & rural specialties" },
  { icon: Bus,         label: "Transportation and sightseeing arrangements" },
  { icon: School,      label: "Educational tours — school, college & corporate programmes" },
  { icon: BookOpen,    label: "Training programmes & knowledge sharing initiatives" },
  { icon: Stethoscope, label: "Agri-Clinic extension services" },
  { icon: Users,       label: "Family farm visit programmes" },
];

const GUIDANCE_ORGS = [
  {
    id: "g1",
    short: "AIR",
    full: "All India Radio (AIR), Mysuru",
  },
  {
    id: "g2",
    short: "CCS NIAM",
    full: "CCS National Institute of Agricultural Marketing, Jaipur",
  },
  {
    id: "g3",
    short: "KSTDC",
    full: "Karnataka State Tourism Development Corporation",
  },
  {
    id: "g4",
    short: "VDO",
    full: "Visvesvaraya Development Organization, Mysuru",
  },
];

const RESPONSIBILITIES = [
  {
    id: "r1",
    title: "Franchise Promotion",
    body: "Promote partner farms through the company's website, digital marketing platforms, social media campaigns, and promotional activities.",
    color: "#2d6138",
  },
  {
    id: "r2",
    title: "Booking & Customer Management",
    body: "Manage customer enquiries, reservations, visitor support, and end-to-end customer service.",
    color: "#d4820a",
  },
  {
    id: "r3",
    title: "Training & Technical Support",
    body: "Provide operational guidance, hospitality training, marketing support, and quality standards to franchise partners.",
    color: "#1e6091",
  },
  {
    id: "r4",
    title: "Marketing & Business Development",
    body: "Develop innovative marketing strategies, promotional campaigns, and business partnerships to increase tourist footfall and growth.",
    color: "#6b3200",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">

      {/* ── Hero Banner ─────────────────────────────────────────────── */}
      <section
        className="section-padding text-white text-center relative overflow-hidden"
        style={{ background: "linear-gradient(to bottom, #071209 0%, #122214 60%, #0d1f0e 100%)" }}
      >
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] opacity-20"
            style={{ background: "radial-gradient(ellipse, #2d6138, transparent)", top: "-60px", filter: "blur(50px)" }} />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 opacity-10 rounded-full"
            style={{ background: "radial-gradient(circle, #d4820a, transparent)", filter: "blur(50px)" }} />
        </div>

        <div className="container-site max-w-3xl relative">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            About Our Company
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-white mb-6 leading-tight">
            Promoting India&apos;s Rural Heritage<br />
            <em className="not-italic" style={{
              background: "linear-gradient(135deg, #93c49e, #f0bc60)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Through Farm-Based Tourism
            </em>
          </h1>
          <p className="text-white/70 text-base font-light leading-relaxed max-w-2xl mx-auto mb-3">
            Agriyana Tourism Private Limited is a pioneering agri-tourism company dedicated to
            connecting farmers, tourists, educational institutions, corporates, and rural communities
            through sustainable tourism experiences.
          </p>
          <p className="text-[#f0bc60]/80 text-sm font-semibold tracking-wide italic">
            &ldquo;{SITE_TAGLINE}&rdquo;
          </p>
        </div>
      </section>

      {/* ── Company Profile ─────────────────────────────────────────── */}
      <section className="section-padding container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label mb-4">Company Profile</span>
            <h2 className="display-heading mt-4 mb-6">
              Agriyana Tourism<br />
              <em>Private Limited</em>
            </h2>
            <p className="text-[#374151] text-base leading-relaxed mb-5 font-light">
              Agriyana Tourism Private Limited is a pioneering agri-tourism company dedicated to
              promoting India&apos;s rich rural heritage through immersive, authentic, and sustainable
              farm-based tourism experiences.
            </p>
            <p className="text-[#374151] text-base leading-relaxed font-light">
              The company connects farmers, tourists, educational institutions, corporates, and rural
              communities — creating meaningful tourism opportunities that celebrate agriculture,
              nature, and local culture across Karnataka and beyond.
            </p>
          </div>

          <div
            className="p-8 rounded-3xl border"
            style={{
              background: "linear-gradient(135deg, #071209, #0d1f0e)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3 className="text-white/50 text-xs font-bold uppercase tracking-[0.2em] mb-6">
              Registered Office
            </h3>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(45,97,56,0.25)", border: "1px solid rgba(45,97,56,0.4)" }}>
                <MapPin className="w-5 h-5 text-[#93c49e]" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm leading-relaxed">
                  {CONTACT.registeredAddress}
                </p>
              </div>
            </div>
            <div className="border-t border-white/8 pt-6 space-y-4">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Website</p>
                <a href="https://www.agriyana.com" target="_blank" rel="noopener noreferrer"
                  className="text-[#93c49e] text-sm font-semibold hover:text-[#f0bc60] transition-colors">
                  {CONTACT.website}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Vision & Mission ─────────────────────────────────────────── */}
      <section className="section-padding" style={{ background: "#f4f7ed" }}>
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-label mb-3">Our Purpose</span>
            <h2 className="display-heading mt-3">Vision &amp; Mission</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div
              className="p-10 rounded-3xl shadow-xl"
              style={{ background: "linear-gradient(135deg, #071209, #122214)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: "rgba(45,97,56,0.25)", border: "1px solid rgba(45,97,56,0.4)" }}>
                <Eye className="w-7 h-7 text-[#93c49e]" />
              </div>
              <span className="text-[#9dcea8] text-xs font-bold uppercase tracking-[0.2em] block mb-3">Our Vision</span>
              <h3 className="font-serif text-2xl font-normal text-white mb-5 leading-snug">
                A Vibrant &amp; Sustainable Agri-Tourism Ecosystem
              </h3>
              <p className="text-white/65 text-sm leading-relaxed">
                To leverage India&apos;s rich rural heritage by developing a vibrant and sustainable
                agri-tourism ecosystem that generates rural employment, preserves local culture,
                conserves natural resources, and offers memorable experiences to visitors.
              </p>
            </div>

            {/* Mission */}
            <div className="p-10 rounded-3xl bg-white border border-[#f0e8d8] shadow-lg">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: "#edf7ef", border: "1px solid #9dcea8" }}>
                <Target className="w-7 h-7 text-[#2d6138]" />
              </div>
              <span className="text-[#b35e1a] text-xs font-bold uppercase tracking-[0.2em] block mb-3">Our Mission</span>
              <h3 className="font-serif text-2xl font-bold text-[#122214] mb-5 leading-snug">
                Fostering Collaboration Across India&apos;s Agri-Tourism Sector
              </h3>
              <p className="text-[#374151] text-sm leading-relaxed">
                To foster collaboration among government agencies, industry partners, NGOs,
                educational institutions, farmers, and local communities to promote and strengthen
                agri-tourism throughout India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Objectives ──────────────────────────────────────────────── */}
      <section className="section-padding container-site">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label mb-3">Our Objectives</span>
          <h2 className="display-heading mt-3">What We Aim to Achieve</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {OBJECTIVES.map((obj) => {
            const Icon = obj.icon;
            return (
              <div
                key={obj.id}
                className="relative p-8 rounded-3xl bg-white border border-[#f0e8d8] overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}
              >
                {/* Large number watermark */}
                <span
                  className="absolute top-4 right-6 font-serif font-bold text-7xl leading-none select-none opacity-[0.06]"
                  style={{ color: obj.color }}
                >
                  {obj.number}
                </span>

                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: obj.bg }}
                >
                  <Icon className="w-6 h-6" style={{ color: obj.color }} />
                </div>
                <h3 className="font-bold text-[#0d1f0e] text-lg mb-3">{obj.title}</h3>
                <p className="text-[#6b7280] text-sm leading-relaxed">{obj.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Major Activities ─────────────────────────────────────────── */}
      <section className="section-padding" style={{ background: "#f4f7ed" }}>
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-label mb-3">What We Do</span>
            <h2 className="display-heading mt-3">Major Activities</h2>
            <p className="text-[#6b7280] text-sm leading-relaxed mt-4 max-w-xl mx-auto">
              From farm-based tourism to educational tours and cultural programmes, we offer a wide
              range of experiences that celebrate India&apos;s agricultural heritage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACTIVITIES.map((act, i) => {
              const Icon = act.icon;
              const colors = ["#2d6138", "#d4820a", "#1e6091", "#6b3200", "#2d6138", "#d4820a", "#1e6091", "#6b3200", "#2d6138", "#1e6091"];
              const bgs = ["#eaf4ec", "#fef8ec", "#e8f4fc", "#fdf5eb", "#eaf4ec", "#fef8ec", "#e8f4fc", "#fdf5eb", "#eaf4ec", "#e8f4fc"];
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#f0e8d8]"
                  style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: bgs[i % bgs.length] }}>
                    <Icon className="w-5 h-5" style={{ color: colors[i % colors.length] }} />
                  </div>
                  <p className="text-[#374151] text-sm leading-relaxed font-medium pt-2">{act.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Institutional Guidance ───────────────────────────────────── */}
      <section className="section-padding container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label mb-4">Guidance &amp; Training</span>
            <h2 className="display-heading mt-4 mb-6">
              Supported by Leading<br />
              <em>National Institutions</em>
            </h2>
            <p className="text-[#374151] text-base leading-relaxed font-light mb-6">
              Agriyana Tourism has received valuable guidance and agri-tourism training from
              prestigious national institutions, helping shape our approach to responsible,
              high-quality agri-tourism development.
            </p>
            <p className="text-[#6b7280] text-sm leading-relaxed font-light">
              This institutional guidance has enriched our understanding of agri-tourism best
              practices, marketing, and sustainable rural tourism development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GUIDANCE_ORGS.map((org) => (
              <div
                key={org.id}
                className="p-6 rounded-2xl bg-white border border-[#f0e8d8] flex flex-col gap-3"
                style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
              >
                <div
                  className="inline-flex px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider self-start"
                  style={{ background: "#edf7ef", color: "#2d6138" }}
                >
                  {org.short}
                </div>
                <p className="text-[#374151] text-sm leading-relaxed font-medium">{org.full}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team Section ───────────────────────────────────────────── */}
      <TeamSection />

      {/* ── Company Responsibilities ─────────────────────────────────── */}
      <section
        className="section-padding"
        style={{ background: "linear-gradient(135deg, #071209 0%, #0d1f0e 100%)" }}
      >
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-label section-label-gold mb-3">For Farm Partners</span>
            <h2 className="section-heading mt-3 text-white">Our Responsibilities<br />to Franchise Partners</h2>
            <p className="text-white/40 text-sm leading-relaxed mt-4 max-w-xl mx-auto">
              As the central network platform, Agriyana provides comprehensive support to every
              partner farm in our network.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {RESPONSIBILITIES.map((r) => (
              <div
                key={r.id}
                className="p-7 rounded-3xl"
                style={{
                  background: "rgba(255,255,255,0.045)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  className="w-2 h-8 rounded-full mb-5"
                  style={{ background: r.color }}
                />
                <h3 className="text-white font-bold text-base mb-3">{r.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="section-padding container-site text-center">
        <div
          className="p-12 rounded-3xl text-white"
          style={{ background: "linear-gradient(135deg, #2d6138, #1b3d1e)" }}
        >
          <h2 className="font-serif text-4xl font-normal mb-4 text-white">
            Experience Agriyana Firsthand
          </h2>
          <p className="text-white/75 text-sm max-w-lg mx-auto mb-8">
            Discover our farm destinations and book an authentic agri-tourism experience that
            connects you with India&apos;s rich rural heritage.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/farms" className="btn bg-white text-[#122214] font-bold text-xs uppercase tracking-wider py-4 px-8">
              Explore Destinations
            </Link>
            <Link href="/contact" className="btn btn-outline-white text-xs font-bold uppercase tracking-wider py-4 px-8">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
