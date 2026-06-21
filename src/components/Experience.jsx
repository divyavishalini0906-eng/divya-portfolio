"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { internship } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading index="03" label="Experience" title="Where I've worked" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-bright glow-blue relative overflow-hidden rounded-2xl p-8 sm:p-10"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <Briefcase size={20} className="text-cyan-300" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {internship.title}
                </h3>
                <p className="mt-1 text-sm text-violet-300">{internship.company}</p>
              </div>
            </div>
            <span className="self-start rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs text-slate-400 sm:self-auto">
              Internship
            </span>
          </div>

          <div className="relative mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {internship.responsibilities.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.03] px-4 py-3"
              >
                <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                <span className="text-sm text-slate-300">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
