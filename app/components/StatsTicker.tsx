"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { statsTicker } from "../data/caseStudies";

export function StatsTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % statsTicker.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stat = statsTicker[index];

  return (
    <div
      className="relative h-10 overflow-hidden"
      aria-live="polite"
      aria-label="Key metrics ticker"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 flex items-center justify-center gap-2 text-center"
        >
          <span className="text-xl font-bold text-accent sm:text-2xl">
            {stat.value}
          </span>
          <span className="text-sm text-muted sm:text-base">
            {stat.label}
          </span>
          <span className="text-xs text-muted/60">— {stat.client}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
