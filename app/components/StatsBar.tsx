"use client";

import { motion } from "framer-motion";

interface Stat {
  label: string;
  value: string;
}

export function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <div
      className="flex flex-col gap-3 rounded-xl border border-border bg-stats-bg p-4 sm:flex-row sm:items-center sm:gap-0 sm:divide-x sm:divide-border"
      role="list"
      aria-label="Key metrics"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.15, duration: 0.4 }}
          className="flex items-center gap-2 sm:px-5 first:sm:pl-0 last:sm:pr-0"
          role="listitem"
        >
          <span className="text-lg font-bold text-accent sm:text-xl">{stat.value}</span>
          <span className="text-sm text-muted">{stat.label}</span>
        </motion.div>
      ))}
    </div>
  );
}
