"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { GlowingOrb } from "@/components/GlowingOrb";
import { ExploreScreen } from "@/components/screens/ExploreScreen";
import { FollowScreen } from "@/components/screens/FollowScreen";
import { WorkScreen } from "@/components/screens/WorkScreen";

type Stage = "home" | "explore" | "follow" | "work";

const MENU = [
  { id: "explore" as const, label: "Explore" },
  { id: "follow" as const, label: "Follow" },
  { id: "work" as const, label: "Work with me" },
];

function useParallax(enabled: boolean) {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;

    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      setP({
        x: (e.clientX - cx) / Math.max(cx, 1),
        y: (e.clientY - cy) / Math.max(cy, 1),
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);
  return p;
}

export function PavanExperience() {
  const [stage, setStage] = useState<Stage>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPriming, setMenuPriming] = useState(false);
  const [shake, setShake] = useState(false);
  const shakeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const parallax = useParallax(stage === "home");

  const triggerShake = useCallback(() => {
    setShake(true);
    if (shakeTimer.current) clearTimeout(shakeTimer.current);
    shakeTimer.current = setTimeout(() => setShake(false), 420);
  }, []);

  useEffect(() => {
    return () => {
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
      if (menuTimer.current) clearTimeout(menuTimer.current);
    };
  }, []);

  const openMenu = () => {
    if (menuOpen || menuPriming) return;
    triggerShake();
    setMenuPriming(true);
    if (menuTimer.current) clearTimeout(menuTimer.current);
    menuTimer.current = setTimeout(() => {
      setMenuPriming(false);
      setMenuOpen(true);
    }, 260);
  };

  const goHome = () => {
    setStage("home");
    setMenuOpen(false);
    setMenuPriming(false);
    if (menuTimer.current) clearTimeout(menuTimer.current);
  };

  const angles = MENU.map((_, i) => -Math.PI / 2 + (i * 2 * Math.PI) / 3);
  const radius = 128;

  return (
    <div className="fixed inset-0 overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,80,200,0.12),transparent)]" />

      <AnimatePresence mode="sync">
        {stage === "home" && (
          <motion.div
            key="home"
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.14 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative flex w-full max-w-md flex-col items-center"
              style={{
                x: parallax.x * 10,
                y: parallax.y * 10,
              }}
              transition={{ type: "spring", stiffness: 40, damping: 18 }}
            >
              <div className="relative mb-10 flex h-64 w-full max-w-[18rem] items-center justify-center sm:h-72 sm:max-w-[20rem]">
                <button
                  type="button"
                  aria-expanded={menuOpen}
                  aria-label={menuOpen ? "Menu open" : "Open menu"}
                  className="relative z-10 flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 outline-none ring-violet-400/40 focus-visible:ring-2"
                  onClick={openMenu}
                >
                  <GlowingOrb
                    menuOpen={menuOpen}
                    menuPriming={menuPriming}
                    shake={shake}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <>
                      {MENU.map((item, i) => {
                        const a = angles[i]!;
                        const tx = Math.cos(a) * radius;
                        const ty = Math.sin(a) * radius;
                        return (
                          <div
                            key={item.id}
                            className="pointer-events-none absolute left-1/2 top-1/2"
                            style={{
                              transform: "translate(-50%, -50%)",
                            }}
                          >
                            <motion.div
                              className="pointer-events-auto"
                              initial={{ opacity: 0, scale: 0.72, x: 0, y: 0 }}
                              animate={{ opacity: 1, scale: 1, x: tx, y: ty }}
                              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.22 } }}
                              transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 24,
                                delay: 0.04 + i * 0.05,
                              }}
                            >
                              <motion.button
                                type="button"
                                className="max-w-[9.5rem] rounded-full border border-white/12 bg-white/[0.06] px-4 py-2.5 text-center text-xs font-medium tracking-wide text-white/90 shadow-[0_0_24px_rgba(0,0,0,0.35)] backdrop-blur-md sm:max-w-none sm:px-5 sm:text-sm"
                                whileHover={{
                                  scale: 1.04,
                                  borderColor: "rgba(255,255,255,0.22)",
                                }}
                                whileTap={{ scale: 1.08 }}
                                onClick={() => setStage(item.id)}
                              >
                                {item.label}
                              </motion.button>
                            </motion.div>
                          </div>
                        );
                      })}
                    </>
                  )}
                </AnimatePresence>
              </div>

              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                  Pavan
                </h1>
                <p className="mt-3 max-w-xs text-pretty text-sm leading-relaxed text-white/50 sm:max-w-sm sm:text-base">
                  Building AI tools & documenting the journey
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        {stage === "explore" && (
          <motion.div
            key="explore"
            className="absolute inset-0 z-20 flex flex-col bg-black"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <ScreenChrome onBack={goHome} />
            <div className="min-h-0 flex-1 overflow-y-auto">
              <ExploreScreen />
            </div>
          </motion.div>
        )}

        {stage === "follow" && (
          <motion.div
            key="follow"
            className="absolute inset-0 z-20 flex flex-col bg-black"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <ScreenChrome onBack={goHome} />
            <div className="min-h-0 flex-1 overflow-y-auto">
              <FollowScreen />
            </div>
          </motion.div>
        )}

        {stage === "work" && (
          <motion.div
            key="work"
            className="absolute inset-0 z-20 flex flex-col bg-black"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <ScreenChrome onBack={goHome} />
            <div className="min-h-0 flex-1 overflow-y-auto">
              <WorkScreen />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ScreenChrome({ onBack }: { onBack: () => void }) {
  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 z-30 flex justify-start p-4 sm:p-6">
      <motion.button
        type="button"
        onClick={onBack}
        className="pointer-events-auto rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium tracking-wide text-white/70 backdrop-blur-sm"
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.12, duration: 0.35 }}
        whileHover={{ scale: 1.04, borderColor: "rgba(255,255,255,0.2)" }}
        whileTap={{ scale: 1.06 }}
      >
        ← Back
      </motion.button>
    </div>
  );
}
