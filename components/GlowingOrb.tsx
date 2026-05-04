"use client";

import { motion } from "framer-motion";

type GlowingOrbProps = {
  menuOpen: boolean;
  menuPriming: boolean;
  shake: boolean;
};

export function GlowingOrb({ menuOpen, menuPriming, shake }: GlowingOrbProps) {
  return (
    <motion.div
      className="relative flex h-[min(42vw,11rem)] w-[min(42vw,11rem)] items-center justify-center touch-manipulation"
      animate={
        shake
          ? {
              x: [0, -4, 4, -3, 3, 0],
              y: [0, 3, -3, 2, -2, 0],
            }
          : { x: 0, y: 0 }
      }
      transition={
        shake
          ? { duration: 0.38, ease: "easeInOut" }
          : { type: "spring", stiffness: 52, damping: 22, mass: 0.8 }
      }
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[-55%] rounded-full bg-gradient-to-br from-violet-500/45 via-indigo-500/35 to-sky-500/40 blur-[48px]"
        animate={{
          opacity: [0.42, 0.72, 0.42],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[-28%] rounded-full bg-gradient-to-tr from-fuchsia-500/25 to-cyan-400/20 blur-2xl"
        animate={{
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="relative h-[72%] w-[72%] rounded-full shadow-[0_0_60px_rgba(139,92,246,0.45)]"
        animate={{
          scale: menuPriming
            ? 1.12
            : menuOpen
              ? [1.04, 1.09, 1.04]
              : [1, 1.07, 1],
        }}
        transition={
          menuPriming
            ? { type: "spring", stiffness: 320, damping: 22 }
            : {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-indigo-500 to-sky-400 opacity-[0.97]" />
        <div className="absolute inset-[12%] rounded-full bg-gradient-to-tr from-white/25 to-transparent blur-md" />
      </motion.div>
    </motion.div>
  );
}
