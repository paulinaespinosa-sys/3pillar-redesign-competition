"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CaseStudy } from "../data/caseStudies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <Link
        href={study.href}
        className="group relative block overflow-hidden rounded-xl border border-card-border bg-card-bg p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
        aria-label={`${study.client} case study: ${study.metrics[0].value} ${study.metrics[0].label}`}
      >
        {/* Glow overlay on hover */}
        <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-accent/0 to-accent/0 transition-all duration-300 group-hover:from-accent/5 group-hover:to-transparent" />

        <div className="relative">
          {/* Header */}
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-foreground">{study.client}</h3>
              <p className="text-sm text-muted">{study.sector}</p>
            </div>
            <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              {study.tags[0]}
            </span>
          </div>

          {/* Challenge */}
          <p className="mb-4 text-sm leading-relaxed text-muted">{study.challenge}</p>

          {/* Stats - slide in on hover */}
          <div className="flex flex-wrap gap-3 transition-all duration-300 sm:translate-y-2 sm:opacity-70 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
            {study.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg bg-surface px-3 py-1.5"
              >
                <span className="text-sm font-bold text-accent">{metric.value}</span>
                <span className="ml-1.5 text-xs text-muted">{metric.label}</span>
              </div>
            ))}
          </div>

          {/* Arrow */}
          <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
            Read case study
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
