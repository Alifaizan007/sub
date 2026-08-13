import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import aitcLogo from "@/assets/aitc-logo.svg";

const INTRO_KEY = "maheshtala-connect-intro-seen-v2";

export function CinematicIntro() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    try {
      if (!window.sessionStorage.getItem(INTRO_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, [reduced]);

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => close(), 4300);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [visible]);

  function close() {
    try {
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // The intro can still close when storage is unavailable.
    }
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden bg-indigo-deep text-ivory"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65 } }}
          role="dialog"
          aria-modal="true"
          aria-label="Maheshtala Connect introduction"
        >
          <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1.5">
            <span className="w-2/3 bg-civic" />
            <span className="w-1/6 bg-ivory" />
            <span className="w-1/6 bg-grass" />
          </div>

          <motion.div
            aria-hidden="true"
            className="absolute -left-40 -top-40 size-[34rem] rounded-full border border-ivory/10"
            animate={{ rotate: 360, scale: [1, 1.05, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -bottom-64 -right-52 size-[42rem] rounded-full border border-grass/25"
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />

          <div className="relative flex min-h-dvh flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.72, rotate: -7 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="flex size-24 items-center justify-center rounded-full bg-ivory p-3 shadow-2xl shadow-black/30 sm:size-28"
            >
              <img src={aitcLogo} alt="" className="h-full w-full object-contain" />
            </motion.div>

            <motion.p
              className="archive-caption mt-7 text-ivory/55"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.55 }}
            >
              People · Place · Public Leadership
            </motion.p>
            <motion.h2
              className="bn-display mt-4 max-w-3xl text-4xl leading-tight sm:text-6xl"
              initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.75, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              মহেশতলার কথা, মহেশতলার ভবিষ্যৎ।
            </motion.h2>
            <motion.p
              className="en-display mt-4 text-xl text-ivory/70 sm:text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.45, duration: 0.7 }}
            >
              Maheshtala Connect · Subhasis Das
            </motion.p>

            <motion.div
              aria-hidden="true"
              className="mt-10 h-px bg-linear-to-r from-civic via-ivory to-grass"
              initial={{ width: 0 }}
              animate={{ width: "min(34rem, 76vw)" }}
              transition={{ delay: 1.75, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <button
            type="button"
            onClick={close}
            className="absolute bottom-6 right-6 min-h-11 border border-ivory/30 px-4 text-xs font-semibold tracking-[0.18em] text-ivory/80 uppercase transition-colors hover:border-ivory hover:text-ivory"
          >
            Enter site →
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
