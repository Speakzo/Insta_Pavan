"use client";

import { motion } from "framer-motion";

const cards = [
  { title: "Projects", hint: "Shipped experiments" },
  { title: "Content", hint: "Notes from the build" },
  { title: "Tools", hint: "Small utilities, big leverage" },
] as const;

export function ExploreScreen() {
  return (
    <div className="flex min-h-full flex-col px-6 pb-10 pt-16 sm:px-10">
      <p className="mb-2 text-xs uppercase tracking-[0.35em] text-white/35">
        Explore
      </p>
      <h1 className="mb-10 text-2xl font-medium tracking-tight text-white/95 sm:text-3xl">
        Curated corners
      </h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c, i) => (
          <motion.button
            key={c.title}
            type="button"
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-sm"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.12 + i * 0.07,
              duration: 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.02, borderColor: "rgba(255,255,255,0.14)" }}
            whileTap={{ scale: 1.02 }}
          >
            <span className="text-lg font-medium text-white/90">{c.title}</span>
            <span className="mt-2 text-sm text-white/45">{c.hint}</span>
            <span
              aria-hidden
              className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-violet-500/15 blur-2xl opacity-70 transition-opacity group-hover:opacity-100"
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
