"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PageTransition } from "../components/PageTransition";
import { CaseStudyCard } from "../components/CaseStudyCard";
import {
  industries,
  roles,
  goals,
  getProspectResult,
} from "../data/prospectLogic";
import { caseStudies } from "../data/caseStudies";

type Step = "industry" | "role" | "goal" | "loading" | "results";

export default function ProspectEngine() {
  const [step, setStep] = useState<Step>("industry");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedGoal, setSelectedGoal] = useState("");
  const [loadingText, setLoadingText] = useState("");

  const handleIndustry = useCallback((id: string) => {
    setSelectedIndustry(id);
    setStep("role");
  }, []);

  const handleRole = useCallback((id: string) => {
    setSelectedRole(id);
    setStep("goal");
  }, []);

  const handleGoal = useCallback(
    (id: string) => {
      setSelectedGoal(id);
      setStep("loading");
      setLoadingText("Analyzing your needs...");
      setTimeout(() => setLoadingText("Matching case studies..."), 1000);
      setTimeout(() => setLoadingText("Curating recommendations..."), 2000);
      setTimeout(() => setStep("results"), 3000);
    },
    []
  );

  const reset = useCallback(() => {
    setStep("industry");
    setSelectedIndustry("");
    setSelectedRole("");
    setSelectedGoal("");
  }, []);

  const result = getProspectResult(selectedIndustry, selectedGoal);
  const matchedStudies = caseStudies.filter((cs) =>
    result.caseStudyIds.includes(cs.id)
  );

  const stepNumber =
    step === "industry" ? 1 : step === "role" ? 2 : step === "goal" ? 3 : 3;

  return (
    <PageTransition>
      <section className="relative min-h-screen pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--hero-gradient-from)] to-[var(--hero-gradient-to)]" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Prospect Engine
            </h1>
            <p className="mt-3 text-muted">
              Get personalized case studies and capabilities in 30 seconds
            </p>
          </motion.div>

          {/* Progress bar */}
          {step !== "loading" && step !== "results" && (
            <div className="mb-10 flex items-center justify-center gap-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      n <= stepNumber
                        ? "bg-accent text-white"
                        : "bg-surface text-muted border border-border"
                    }`}
                  >
                    {n}
                  </div>
                  {n < 3 && (
                    <div
                      className={`h-px w-8 sm:w-16 transition-colors ${
                        n < stepNumber ? "bg-accent" : "bg-border"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Steps */}
          <AnimatePresence mode="wait">
            {step === "industry" && (
              <motion.div
                key="industry"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-center text-xl font-bold text-foreground mb-6">
                  What industry are you in?
                </h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {industries.map((ind) => (
                    <button
                      key={ind.id}
                      onClick={() => handleIndustry(ind.id)}
                      className="group flex items-center gap-3 rounded-xl border border-card-border bg-card-bg p-5 text-left transition-all hover:border-accent/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] active:scale-[0.98]"
                    >
                      <span className="text-2xl" role="img" aria-hidden="true">
                        {ind.icon}
                      </span>
                      <span className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                        {ind.label}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === "role" && (
              <motion.div
                key="role"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-center text-xl font-bold text-foreground mb-6">
                  What&apos;s your role?
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => handleRole(role.id)}
                      className="group flex items-center gap-3 rounded-xl border border-card-border bg-card-bg p-5 text-left transition-all hover:border-accent/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] active:scale-[0.98]"
                    >
                      <span className="text-2xl" role="img" aria-hidden="true">
                        {role.icon}
                      </span>
                      <span className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                        {role.label}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setStep("industry")}
                  className="mt-4 text-sm text-muted hover:text-accent transition-colors"
                >
                  ← Back to industry
                </button>
              </motion.div>
            )}

            {step === "goal" && (
              <motion.div
                key="goal"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-center text-xl font-bold text-foreground mb-6">
                  What&apos;s your primary goal?
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {goals.map((goal) => (
                    <button
                      key={goal.id}
                      onClick={() => handleGoal(goal.id)}
                      className="group flex items-center gap-3 rounded-xl border border-card-border bg-card-bg p-5 text-left transition-all hover:border-accent/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] active:scale-[0.98]"
                    >
                      <span className="text-2xl" role="img" aria-hidden="true">
                        {goal.icon}
                      </span>
                      <span className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                        {goal.label}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setStep("role")}
                  className="mt-4 text-sm text-muted hover:text-accent transition-colors"
                >
                  ← Back to role
                </button>
              </motion.div>
            )}

            {step === "loading" && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center py-24"
              >
                {/* Spinner */}
                <div className="relative mb-8">
                  <div className="h-16 w-16 rounded-full border-2 border-border" />
                  <div className="absolute inset-0 h-16 w-16 animate-spin rounded-full border-2 border-transparent border-t-accent" />
                </div>
                <motion.p
                  key={loadingText}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm font-medium text-muted"
                >
                  {loadingText}
                </motion.p>
              </motion.div>
            )}

            {step === "results" && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Results headline */}
                <div className="mb-8 rounded-xl border border-accent/30 bg-accent/5 p-6 text-center">
                  <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                    {result.headline}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted max-w-2xl mx-auto">
                    {result.pitch}
                  </p>
                </div>

                {/* Capabilities */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    Recommended Capabilities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {result.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 text-sm font-medium text-accent"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Matched case studies */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Relevant Case Studies
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {matchedStudies.map((study) => (
                      <CaseStudyCard key={study.id} study={study} />
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <button
                    onClick={reset}
                    className="inline-flex items-center justify-center rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-surface"
                  >
                    Start Over
                  </button>
                  <Link
                    href="/work/trex"
                    className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-accent/90 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Read Featured Case Study
                  </Link>
                </div>

                {/* Sticky mobile CTA */}
                <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-background/90 backdrop-blur-md p-4 sm:hidden z-40">
                  <Link
                    href="mailto:hello@3pillar.com"
                    className="flex w-full items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white"
                  >
                    Contact Us
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </PageTransition>
  );
}
