"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/content";

const accentMap = {
  blue: "from-blue-500/20 via-blue-500/5",
  violet: "from-violet-500/20 via-violet-500/5",
  cyan: "from-cyan-500/20 via-cyan-500/5",
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          index="04"
          label="Projects"
          title="Things I've built"
          description="From IoT safety systems to ML-driven predictions — a mix of hardware, data, and full-stack work."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
              className="cursor-hover card-hover glass group relative overflow-hidden rounded-2xl p-7"
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${accentMap[project.accent]} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between">
                <span className="font-mono text-xs text-slate-600">
                  0{i + 1}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
                />
              </div>

              <h3 className="relative mt-4 font-display text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>

              <div className="relative mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
