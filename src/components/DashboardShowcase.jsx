"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Expand, TrendingUp, X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { dashboard } from "@/data/content";

export default function DashboardShowcase() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="dashboard" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          index="05"
          label={dashboard.subtitle}
          title={dashboard.title}
          description={dashboard.description}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-bright glow-cyan grid grid-cols-1 gap-0 overflow-hidden rounded-2xl lg:grid-cols-[1.4fr_1fr]"
        >
          {/* Image preview with hover zoom + modal trigger */}
          <button
            onClick={() => setOpen(true)}
            className="cursor-hover group relative block overflow-hidden border-b border-white/10 text-left lg:border-b-0 lg:border-r"
            aria-label="Open full-screen dashboard view"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0e1f]">
              <Image
                src={dashboard.image}
                alt="Route Level Performance Dashboard built in Power BI showing trip volume, delay severity and route-wise average delay"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
              <div className="absolute bottom-4 right-4 flex translate-y-2 items-center gap-2 rounded-full bg-black/60 px-4 py-2 font-mono text-xs text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <Expand size={14} />
                View full screen
              </div>
            </div>
          </button>

          {/* Details panel */}
          <div className="flex flex-col justify-between p-7 sm:p-8">
            <div>
              <div className="mb-2 flex items-center gap-2 text-cyan-300">
                <TrendingUp size={16} />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Power BI Project
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white">
                Dashboard highlights
              </h3>
              <ul className="mt-4 space-y-2.5">
                {dashboard.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm text-slate-400">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {dashboard.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 font-mono text-[11px] text-cyan-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Metric strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {dashboard.metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass card-hover rounded-xl p-5 text-center"
            >
              <p className="font-display text-2xl font-bold text-gradient">
                {m.value}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-300">{m.label}</p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">{m.note}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[250] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Dashboard full screen preview"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10"
            >
              <button
                onClick={() => setOpen(false)}
                className="cursor-hover absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white backdrop-blur transition-colors hover:bg-black/80"
                aria-label="Close full screen view"
              >
                <X size={18} />
              </button>
              <div className="relative aspect-[16/10] w-full bg-[#0a0e1f]">
                <Image
                  src={dashboard.image}
                  alt="Route Level Performance Dashboard full view"
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
