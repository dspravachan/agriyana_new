import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Target, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Vision — Agriyana Tourism",
  description:
    "Agriyana's vision: to leverage India's rich rural heritage by developing a vibrant and sustainable agri-tourism ecosystem that generates rural employment, preserves local culture, and offers memorable experiences.",
};

export default function VisionPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      <section
        className="section-padding text-white text-center"
        style={{ background: "linear-gradient(to bottom, #071209, #122214)" }}
      >
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Company Vision
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-white mb-6">
            A Vibrant &amp; Sustainable Agri-Tourism Ecosystem
          </h1>
          <p className="text-white/70 text-base font-light leading-relaxed">
            To leverage India&apos;s rich rural heritage by developing a vibrant and sustainable
            agri-tourism ecosystem that generates rural employment, preserves local culture,
            conserves natural resources, and offers memorable experiences to visitors.
          </p>
        </div>
      </section>

      <section className="section-padding container-site max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-[#122214] text-white p-8 rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
              <Eye className="w-6 h-6 text-[#9dcea8]" />
            </div>
            <h2 className="font-serif text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-white/75 text-sm leading-relaxed">
              To leverage India&apos;s rich rural heritage by developing a vibrant and sustainable
              agri-tourism ecosystem that generates rural employment, preserves local culture,
              conserves natural resources, and offers memorable experiences to visitors.
            </p>
          </div>

          <div className="bg-white border border-[#f0e8d8] p-8 rounded-3xl shadow-md">
            <div className="w-12 h-12 rounded-2xl bg-[#edf7ef] flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-[#2d6138]" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#122214] mb-4">What We Aim to Build</h2>
            <ul className="space-y-3 text-sm text-[#374151]">
              {[
                "Generate sustainable rural employment opportunities",
                "Preserve and celebrate India's local agricultural culture",
                "Conserve natural resources through responsible tourism",
                "Offer memorable, authentic farm-based experiences",
                "Connect urban communities with rural India",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2d6138] mt-2 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <Link href="/about" className="btn btn-primary text-xs font-bold uppercase tracking-wider py-4 px-8">
            Learn About Agriyana
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
