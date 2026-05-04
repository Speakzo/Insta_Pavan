"use client";

import { motion } from "framer-motion";
import { social } from "@/lib/links";

const items = [
  {
    label: "Instagram",
    href: social.instagram,
    accent: "from-pink-500/30 to-purple-600/20",
  },
  {
    label: "YouTube",
    href: social.youtube,
    accent: "from-red-500/25 to-rose-600/15",
  },
  {
    label: "Twitter",
    href: social.twitter,
    accent: "from-sky-500/25 to-blue-600/20",
  },
] as const;

export function FollowScreen() {
  return (
    <div className="flex min-h-full flex-col justify-center px-6 pb-12 pt-16 sm:px-10">
      <p className="mb-2 text-center text-xs uppercase tracking-[0.35em] text-white/35">
        Follow
      </p>
      <h1 className="mb-12 text-center text-2xl font-medium tracking-tight text-white/95 sm:text-3xl">
        Stay in the loop
      </h1>
      <div className="mx-auto flex w-full max-w-md flex-col gap-4">
        {items.map((item, i) => (
          <motion.a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-r ${item.accent} px-6 py-5 text-center text-lg font-semibold tracking-wide text-white shadow-[0_0_40px_rgba(0,0,0,0.35)] backdrop-blur-md`}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.14 + i * 0.08,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.03, borderColor: "rgba(255,255,255,0.22)" }}
            whileTap={{ scale: 1.06 }}
          >
            <span className="relative z-10">{item.label}</span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
