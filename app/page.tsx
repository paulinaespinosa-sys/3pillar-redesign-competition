"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageTransition } from "./components/PageTransition";
import { StatsTicker } from "./components/StatsTicker";
import { CaseStudyCard } from "./components/CaseStudyCard";
import { caseStudies } from "./data/caseStudies";

const pillars = [
  {
    title: "Minimize Time to Value",
    description:
      "Ship fast, validate faster. We build MVPs that test real hypotheses — not feature factories that ship untested assumptions.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: "Solve for Need",
    description:
      "Deep user research before any code. Contextual inquiry, journey mapping, and validation testing reveal what users actually need — not what stakeholders assume.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    title: "Excel at Change",
    description:
      "Products evolve. Markets shift. We build architectures that flex with your business and teams that thrive in uncertainty.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
];

const featured = caseStudies.filter((cs) => cs.featured);

export default function HomePage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--hero-gradient-from)] to-[var(--hero-gradient-to)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Outcomes Over{" "}
              <span className="text-accent">Services</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
              We don&apos;t build software. We build products that drive measurable
              business outcomes — through product mindset, design-first
              methodology, and engineering excellence.
            </p>

            {/* Stats Ticker */}
            <div className="mt-8 rounded-xl border border-border bg-surface/50 p-4 backdrop-blur-sm">
              <StatsTicker />
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/prospect"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-accent/90 hover:shadow-accent/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                Launch Prospect Engine
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link
                href="/work/trex"
                className="inline-flex items-center justify-center rounded-xl border border-border px-8 py-3.5 text-sm font-semibold text-foreground transition-all hover:bg-surface hover:border-accent/50"
              >
                See Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Mindset */}
      <section className="py-16 sm:py-24" aria-labelledby="mindset-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2
              id="mindset-heading"
              className="text-2xl font-bold text-foreground sm:text-3xl"
            >
              The Product Mindset
            </h2>
            <p className="mt-3 text-muted">
              Three principles that drive every engagement
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="rounded-xl border border-card-border bg-card-bg p-6 transition-all hover:border-accent/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]"
              >
                <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                  {pillar.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section
        className="border-t border-border py-16 sm:py-24"
        aria-labelledby="work-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2
              id="work-heading"
              className="text-2xl font-bold text-foreground sm:text-3xl"
            >
              Proven Outcomes
            </h2>
            <p className="mt-3 text-muted">
              Evidence over promises. Every case study starts with metrics.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 text-center"
          >
            <Link
              href="/prospect"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              Get personalized recommendations with the Prospect Engine
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
