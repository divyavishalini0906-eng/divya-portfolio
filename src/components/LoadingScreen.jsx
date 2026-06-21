"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [alreadyShown] = useState(() => {
    if (typeof document === "undefined") return false;
    const shown = document.body.dataset.loadingMounted === "true";
    document.body.dataset.loadingMounted = "true";
    return shown;
  });
  const [loading, setLoading] = useState(!alreadyShown);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (alreadyShown) return;

    const start = Date.now();
    const duration = 1400;
    let raf;

    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLoading(false), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [alreadyShown]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-[#06070f]"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-sm tracking-[0.3em] text-cyan-300"
            >
              DV.PORTFOLIO
            </motion.div>

            <div className="relative h-px w-56 overflow-hidden bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
                style={{ width: `${progress}%` }}
              />
            </div>

            <motion.span
              className="font-mono text-xs text-slate-500"
              key={progress}
            >
              {progress.toString().padStart(3, "0")}%
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
