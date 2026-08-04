import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, BookOpen, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_NAME } from "@/constants";

export const metadata: Metadata = {
  title: `Educational Tours for Schools & Universities | ${SITE_NAME}`,
  description: "Hands-on agricultural study tours, soil science workshops, organic farming modules, and safety-certified farm excursions for school children and colleges.",
};

export default function EducationalToursPage() {
  return (
    <div className="pt-24 bg-[#fefcf7] min-h-screen">
      <section className="section-padding bg-[#122214] text-white text-center">
        <div className="container-site max-w-3xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#9dcea8] mb-4 inline-block">
            Out-of-Classroom Learning
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mb-6">
            School & Student Educational Tours
          </h1>
          <p className="text-white/80 text-base font-light leading-relaxed">
            Transform textbook lessons into living experiences. Guided modules on seed germination, drip irrigation, vermicomposting, and animal care led by certified agricultural educators.
          </p>
        </div>
      </section>

      <section className="section-padding container-site">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#f0e8d8] text-center shadow-md">
              <BookOpen className="w-10 h-10 text-[#2d6138] mx-auto mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#122214]">Interactive Modules</h3>
              <p className="text-xs text-stone-600 mt-2">Hands-on planting, soil testing & seed bomb creation.</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#f0e8d8] text-center shadow-md">
              <ShieldCheck className="w-10 h-10 text-[#b35e1a] mx-auto mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#122214]">100% Student Safety</h3>
              <p className="text-xs text-stone-600 mt-2">Fenced grounds, trained medical staff & instructor ratio.</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#f0e8d8] text-center shadow-md">
              <GraduationCap className="w-10 h-10 text-[#2d6138] mx-auto mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#122214]">Certificate of Completion</h3>
              <p className="text-xs text-stone-600 mt-2">Eco-ambassador badges & take-home plant kits for all kids.</p>
            </div>
          </div>

          <div className="p-10 rounded-3xl bg-[#edf7ef] border border-[#9dcea8] text-center space-y-6">
            <h2 className="font-serif text-3xl font-bold text-[#122214]">
              Plan a Custom Educational Trip
            </h2>
            <p className="text-stone-600 text-sm max-w-xl mx-auto">
              We host groups from 20 to 300+ students with tailored itineraries, school bus parking, and wholesome hygienic meals.
            </p>
            <Link href="/contact" className="btn btn-terra text-xs font-bold uppercase tracking-wider py-3.5 px-8">
              Request School Outing Brochure
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
