"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { teamMembers } from "@/lib/data";

export default function TeamSection() {
  return (
    <section
      id="team"
      aria-label="Agriyana Leadership & Team Members"
      className="section-padding relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #f4f7ed 0%, #edf4e8 50%, #f7f9f3 100%)",
      }}
    >
      {/* Decorative Background Elements */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #2d6138 1.5px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className="absolute top-0 right-1/4 w-96 h-96 pointer-events-none opacity-[0.08] rounded-full"
        style={{ background: "radial-gradient(circle, #2d6138, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-1/4 w-96 h-96 pointer-events-none opacity-[0.06] rounded-full"
        style={{ background: "radial-gradient(circle, #d4820a, transparent 70%)" }}
      />

      <div className="container-site relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-label mb-4">Leadership &amp; Vision</span>
          <h2 className="display-heading mt-4 mb-5">
            Meet the Team Behind
            <br />
            <em>Agriyana Tourism</em>
          </h2>
          <p className="text-[#4b5563] text-base leading-relaxed max-w-2xl mx-auto font-light">
            Dedicated leadership passionate about promoting India&apos;s rural heritage,
            empowering farming communities, and delivering authentic farm-based tourism experiences.
          </p>
        </motion.div>

        {/* Members Grid - Responsive: 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group relative rounded-3xl bg-white border border-[#e5ebd9] shadow-md hover:shadow-2xl overflow-hidden transition-all duration-500 flex flex-col"
              style={{
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              {/* Top Accent Pill */}
              <div className="absolute top-4 left-4 z-20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#122214]/80 text-[#9dcea8] backdrop-blur-md border border-white/10 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#f0bc60]" />
                  Executive
                </span>
              </div>

              {/* Photo Frame Container */}
              <div className="relative w-full pt-[115%] bg-[#0d1f0e] overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  quality={90}
                />
                
                {/* Gradient Overlay for photo depth */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(7, 18, 9, 0.75) 0%, rgba(7, 18, 9, 0.1) 50%, transparent 100%)",
                  }}
                />

                {/* Name & Title on Image Bottom (Quick Glance) */}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white z-10">
                  <p className="text-[#f0bc60] text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5" />
                    {member.designation}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-white group-hover:text-[#93c49e] transition-colors leading-tight">
                    {member.name}
                  </h3>
                </div>
              </div>

              {/* Details & Bio Body */}
              <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                {/* Bio text */}
                <p className="text-[#4b5563] text-sm leading-relaxed mb-6 font-light">
                  {member.bio}
                </p>

                {/* Contact Badges (if present) */}
                {(member.email || member.mobile) && (
                  <div className="pt-4 border-t border-[#f0e8d8] space-y-2">
                    {member.mobile && (
                      <a
                        href={`tel:${member.mobile.replace(/\s+/g, "")}`}
                        className="flex items-center gap-2.5 text-xs text-[#374151] hover:text-[#2d6138] transition-colors font-medium"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#2d6138] shrink-0" />
                        <span>{member.mobile}</span>
                      </a>
                    )}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-2.5 text-xs text-[#374151] hover:text-[#2d6138] transition-colors font-medium truncate"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#2d6138] shrink-0" />
                        <span className="truncate">{member.email}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
