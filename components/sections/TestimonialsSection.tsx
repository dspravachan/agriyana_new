"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, MessageSquare, ArrowRight, Sparkles } from "lucide-react";
import { getFeaturedApprovedReviews, Review } from "@/lib/reviews";

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    setReviews(getFeaturedApprovedReviews());
  }, []);

  return (
    <section
      id="testimonials"
      aria-label="Visitor Experiences"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #fefcf7 0%, #f7f3e9 100%)" }}
    >
      {/* Subtle background decoration */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none opacity-[0.03]"
        style={{ background: "radial-gradient(circle, #2d6138 0%, transparent 70%)" }}
      />

      <div className="container-site relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#edf7ef] text-[#2d6138] border border-[#9dcea8] mb-4 inline-block">
            Stories From the Farm
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0d1f0e] mb-4">
            Experiences Shared by Our Visitors
          </h2>
          <div className="w-16 h-0.5 bg-[#d4820a] mx-auto mb-4" />
          <p className="text-[#5c685d] text-sm leading-relaxed">
            Authentic feedback and memories from visitors at Disha Farm and Archana Farm.
          </p>
        </motion.div>

        {/* Content: Approved Reviews or Elegant Empty State */}
        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {reviews.map((rev) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl border border-[#e2d5bc] shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? "fill-[#d4820a] text-[#d4820a]" : "text-stone-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[#374151] text-sm leading-relaxed mb-6 italic">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#f5ecda] flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-[#0d1f0e] text-sm">{rev.visitorName}</h4>
                    <span className="text-[11px] text-[#2d6138] font-medium">{rev.farmName}</span>
                  </div>
                  {rev.visitDate && (
                    <span className="text-[10px] text-stone-400">{rev.visitDate}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* ELEGANT EMPTY STATE FOR REAL REVIEWS */
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto bg-white p-10 sm:p-14 rounded-3xl border border-[#e2d5bc] shadow-xl text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-[#edf7ef] border border-[#9dcea8] text-[#2d6138] flex items-center justify-center mx-auto shadow-inner">
              <MessageSquare className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0d1f0e] mb-3">
                Be the First to Share Your Agriyana Story
              </h3>
              <p className="text-sm text-[#5c685d] leading-relaxed max-w-lg mx-auto">
                Real visitor experiences are published here after review. Have you visited <strong>Disha Farm</strong> or <strong>Archana Farm</strong>? Your experience could inspire the next visitor!
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/farms/disha-farm#review-form"
                className="btn btn-primary text-xs font-bold uppercase tracking-wider py-3 px-6 shadow-md"
              >
                Review Disha Farm
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/farms/archana-farm#review-form"
                className="btn btn-outline text-xs font-bold uppercase tracking-wider py-3 px-6"
              >
                Review Archana Farm
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
