"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    question: "What is included in a Day Visit package?",
    answer: "Day Visit packages include traditional welcome drinks, guided 50-acre farm tours, interactive activities (tractor rides, fruit picking, animal feeding), an authentic woodfire organic banana-leaf lunch, and evening tea with fresh farm snacks."
  },
  {
    question: "How far are the farms from Mysuru and Bengaluru?",
    answer: "All Agriyana farms are located within 15 to 35 minutes (15–30 km) drive from Mysuru city center. From Bengaluru, they are easily accessible in 2 to 3 hours via the Mysuru Expressway."
  },
  {
    question: "Is prior booking mandatory before visiting?",
    answer: "Yes, to ensure an intimate, peaceful, and uncrowded luxury experience, we limit daily guest numbers. We recommend booking online at least 24–48 hours prior to your visit."
  },
  {
    question: "Are the farm stays suitable for senior citizens and young kids?",
    answer: "Absolutely! Our farms feature flat paved pathways, shaded rest pavilions, gentle activities like animal feeding and pottery, and dedicated eco-cottages designed for comfort across generations."
  },
  {
    question: "What kind of food is served at the farms?",
    answer: "We serve 100% fresh, organic farm-to-table meals cooked using traditional clay pots and woodfire stoves. Menu includes authentic regional Karnataka dishes, fresh salads, tender coconut, and Sattvic vegetarian meals."
  },
  {
    question: "Are pets allowed at the farm destinations?",
    answer: "Yes, Archana Farm and Giridhama welcome well-behaved pets! Please notify us during booking so we can arrange suitable cottage accommodations."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #fefcf7 0%, #f3f8f4 50%, #fefcf7 100%)" }}
    >
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: "radial-gradient(circle at 1.5px 1.5px, #2d6138 1px, transparent 0)", backgroundSize: "36px 36px" }} />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none opacity-[0.05] rounded-full"
        style={{ background: "radial-gradient(circle, #d4820a, transparent)", filter: "blur(60px)" }} />

      <div className="container-site max-w-4xl relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="section-label mb-5">Frequently Asked Questions</span>
          <h2 className="display-heading mt-5 mb-4">
            Everything You Need To Know <br />
            <em>Before Your Farm Visit</em>
          </h2>
          <p className="text-[#6b7280] text-sm leading-relaxed max-w-xl mx-auto">
            Can&apos;t find your answer? <a href="tel:+919845012345" className="text-[#2d6138] font-semibold hover:underline">Call our team</a> anytime.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "#fff",
                  border: `1px solid ${isOpen ? "#93c49e" : "#f0e8d8"}`,
                  boxShadow: isOpen
                    ? "0 8px 32px rgba(45,97,56,0.10)"
                    : "0 2px 8px rgba(0,0,0,0.03)",
                  transition: "all 0.3s ease",
                }}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6138] focus-visible:ring-inset"
                  aria-expanded={isOpen}
                  suppressHydrationWarning
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                      style={{
                        background: isOpen ? "linear-gradient(135deg, #2d6138, #1b3d1e)" : "#eaf4ec",
                      }}
                    >
                      <HelpCircle
                        className="w-4 h-4 transition-colors duration-300"
                        style={{ color: isOpen ? "#fff" : "#2d6138" }}
                      />
                    </div>
                    <span
                      className="font-serif text-base font-bold leading-snug transition-colors duration-200"
                      style={{ color: isOpen ? "#0d1f0e" : "#1a2e1c" }}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                    style={{
                      background: isOpen ? "#eaf4ec" : "transparent",
                      border: `1px solid ${isOpen ? "#93c49e" : "#f0e8d8"}`,
                    }}
                  >
                    <ChevronDown
                      className="w-4 h-4 text-[#2d6138] transition-transform duration-350"
                      style={{ transform: isOpen ? "rotate(180deg)" : "none" }}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-[4.25rem]">
                        <div className="w-full h-px mb-4" style={{ background: "linear-gradient(to right, #c8e4ce, transparent)" }} />
                        <p className="text-[#6b7280] text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
