"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { PageTransition } from "../../components/PageTransition";
import { StatsBar } from "../../components/StatsBar";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-4xl font-bold text-accent sm:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

function ScrollSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const timeline = [
  {
    phase: "Discovery",
    title: "User Research",
    description:
      "We started by understanding DIYers — their frustrations, their workflows, and why existing tools failed them. Existing deck design tools assumed professional knowledge. White-label solutions felt generic and untrustworthy.",
  },
  {
    phase: "Insight",
    title: "The Shopping List Moment",
    description:
      'The breakthrough came when we realized DIYers didn\'t just want to design a deck — they wanted to know exactly what to buy. A real-time "shopping list" that updated as they designed would bridge the gap between inspiration and purchase.',
  },
  {
    phase: "Prototype",
    title: "Rapid Prototyping",
    description:
      "We built low-fidelity prototypes and tested them with real DIYers. The photorealistic rendering feature emerged from user feedback — people needed to see their actual deck, not wireframes, to commit to a purchase.",
  },
  {
    phase: "Build",
    title: "React + Unity Solution",
    description:
      "The final product combined React for the web interface with Unity for photorealistic 3D rendering. Users could design their deck in a browser, see it rendered in their actual backyard, and get an instant material list with pricing.",
  },
  {
    phase: "Outcome",
    title: "2x Revenue — Twice",
    description:
      "Revenue doubled in the first year post-launch. Then it doubled again the following year. The deck designer didn't just sell more decking — it created a new buying experience that made Trex the default choice for DIYers.",
  },
];

export default function TrexCaseStudy() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--hero-gradient-from)] to-[var(--hero-gradient-to)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back to Home
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent mb-4">
              Case Study — Retail / Home Improvement
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Trex Deck Designer
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              How design-first methodology and deep user research turned a deck
              builder into a revenue-doubling machine.
            </p>
          </motion.div>

          {/* Stats Bar */}
          <div className="mt-8">
            <StatsBar
              stats={[
                { label: "Revenue Growth", value: "2x" },
                { label: "Tech Stack", value: "React + Unity" },
                { label: "Sustained Growth", value: "2 Years" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-16 sm:py-24" aria-labelledby="challenge-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <ScrollSection>
              <h2
                id="challenge-heading"
                className="text-2xl font-bold text-foreground sm:text-3xl"
              >
                The Challenge
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Trex, the world&apos;s largest manufacturer of composite decking,
                had a problem. Their existing online deck design tools were
                built for professionals — not the DIY homeowners who actually
                buy most of their product.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                White-label solutions from vendors felt generic and failed to
                convert. Homeowners would browse, get confused, and leave.
                The gap between &quot;I want a new deck&quot; and &quot;Here&apos;s my
                material order&quot; was a chasm.
              </p>
            </ScrollSection>

            {/* Mockup placeholder */}
            <ScrollSection className="mt-12">
              <div className="aspect-video rounded-xl border border-border bg-surface flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex rounded-lg bg-accent/10 p-4 mb-3">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted">Trex Deck Designer Interface</p>
                  <p className="text-xs text-muted/60 mt-1">High-fidelity product mockup</p>
                </div>
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>

      {/* Methodology Timeline */}
      <section
        className="border-t border-border py-16 sm:py-24"
        aria-labelledby="journey-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollSection>
            <h2
              id="journey-heading"
              className="text-center text-2xl font-bold text-foreground sm:text-3xl"
            >
              The Journey
            </h2>
            <p className="mt-3 text-center text-muted">
              From user research to 2x revenue in 5 phases
            </p>
          </ScrollSection>

          <div className="relative mt-12 mx-auto max-w-3xl">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border sm:left-1/2" />

            {timeline.map((item, i) => (
              <ScrollSection
                key={item.phase}
                className={`relative mb-12 last:mb-0 pl-12 sm:pl-0 ${
                  i % 2 === 0
                    ? "sm:pr-[calc(50%+2rem)] sm:text-right"
                    : "sm:pl-[calc(50%+2rem)]"
                }`}
              >
                {/* Dot */}
                <div
                  className={`absolute left-2.5 top-1 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background sm:left-1/2 sm:-translate-x-1/2`}
                />

                <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent uppercase tracking-wider mb-2">
                  {item.phase}
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </ScrollSection>
            ))}
          </div>
        </div>
      </section>

      {/* Outcome metrics */}
      <section
        className="border-t border-border py-16 sm:py-24"
        aria-labelledby="outcome-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollSection className="text-center">
            <h2
              id="outcome-heading"
              className="text-2xl font-bold text-foreground sm:text-3xl"
            >
              The Outcome
            </h2>
            <p className="mt-3 text-muted mb-12">
              Measurable impact, sustained growth
            </p>
          </ScrollSection>

          <div className="grid gap-8 sm:grid-cols-3">
            <ScrollSection className="rounded-xl border border-card-border bg-card-bg p-8 text-center">
              <CountUp target={2} suffix="x" />
              <p className="mt-2 text-sm font-medium text-muted">
                Revenue Growth — Year 1
              </p>
            </ScrollSection>
            <ScrollSection className="rounded-xl border border-card-border bg-card-bg p-8 text-center">
              <CountUp target={2} suffix="x" />
              <p className="mt-2 text-sm font-medium text-muted">
                Revenue Growth — Year 2
              </p>
            </ScrollSection>
            <ScrollSection className="rounded-xl border border-card-border bg-card-bg p-8 text-center">
              <CountUp target={100} suffix="%" />
              <p className="mt-2 text-sm font-medium text-muted">
                Custom React + Unity Build
              </p>
            </ScrollSection>
          </div>

          {/* CTA */}
          <ScrollSection className="mt-16 text-center">
            <p className="text-lg text-muted mb-6">
              Want outcomes like Trex? Let us analyze your opportunity.
            </p>
            <Link
              href="/prospect"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-accent/90 hover:scale-[1.02] active:scale-[0.98]"
            >
              Launch Prospect Engine
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </ScrollSection>
        </div>
      </section>
    </PageTransition>
  );
}
