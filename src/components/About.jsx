"use client";

import { motion } from "framer-motion";
import { GraduationCap, Sparkles, Target } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/content";

const stats = [
  { icon: GraduationCap, label: "CGPA", value: profile.cgpa },
  { icon: Target, label: "Graduating", value: profile.graduation },
  { icon: Sparkles, label: "Focus", value: "Full Stack + Data" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading index="01" label="About Me" title="The person behind the code" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="glass card-hover relative overflow-hidden rounded-2xl p-1"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-gradient-to-br from-blue-900/40 via-[#0d1226] to-violet-900/40">
              <div className="absolute inset-0 grid-backdrop opacity-30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-white/5 font-display text-4xl font-bold text-gradient">
                  <img src="/profile.png" alt="Divya Vishalini" className="h-28 w-28 rounded-full object-cover border border-white/10" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {profile.name}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-cyan-300">
                    Full Stack Developer
                  </p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/10 bg-black/40 px-3 py-2 backdrop-blur">
                <p className="font-mono text-[11px] text-slate-400">{profile.college}</p>
              </div>
            </div>
          </motion.div>

          {/* Copy + stats */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="text-lg leading-relaxed text-slate-300"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {stats.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="glass card-hover rounded-xl p-5"
                >
                  <Icon size={18} className="text-cyan-400" />
                  <p className="mt-3 font-display text-xl font-bold text-white">
                    {value}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass mt-6 rounded-xl border-l-2 border-l-violet-400 p-5"
            >
              <p className="text-sm text-slate-400">
                Currently pursuing my degree at{" "}
                <span className="text-slate-200">{profile.college}</span>,
                expected to graduate in{" "}
                <span className="text-slate-200">{profile.graduation}</span>,
                while building hands-on experience across web development
                and applied data analytics.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
