"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

interface StickyBookButtonProps {
  farmSlug?: string;
  farmName?: string;
}

export default function StickyBookButton({ farmSlug }: StickyBookButtonProps = {}) {
  const href = farmSlug ? `/book?farm=${farmSlug}` : "/book";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 0.6 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <Link
        href={href}
        aria-label="Book a farm experience"
        className="btn btn-gold flex items-center gap-2 text-xs font-bold uppercase tracking-wider py-3 px-5 shadow-2xl"
        style={{
          boxShadow: "0 8px 32px rgba(212,130,10,0.5), 0 2px 8px rgba(0,0,0,0.15)",
        }}
        suppressHydrationWarning
      >
        <Calendar className="w-4 h-4" />
        Book Now
      </Link>
    </motion.div>
  );
}
