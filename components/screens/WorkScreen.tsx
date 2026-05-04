"use client";

import { motion } from "framer-motion";
import { contactMail } from "@/lib/links";

export function WorkScreen() {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 pb-16 pt-16 text-center sm:px-10">
      <p className="mb-3 text-xs uppercase tracking-[0.35em] text-white/35">
        Collaborate
      </p>
      <h1 className="max-w-lg text-balance text-3xl font-medium leading-tight tracking-tight text-white/95 sm:text-4xl">
        Let&apos;s build something
      </h1>
      <p className="mt-4 max-w-md text-pretty text-sm text-white/45 sm:text-base">
        Product, prototypes, or a focused build sprint — clear scope, calm execution.
      </p>
      <motion.a
        href={contactMail}
        className="mt-10 inline-flex rounded-full border border-white/15 bg-white/[0.06] px-10 py-4 text-sm font-medium tracking-wide text-white shadow-[0_0_48px_rgba(139,92,246,0.18)] backdrop-blur-sm"
        initial={{ opacity: 0, y: 12, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.18, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.04, borderColor: "rgba(255,255,255,0.28)" }}
        whileTap={{ scale: 1.07 }}
      >
        Contact me
      </motion.a>
    </div>
  );
}
