"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/content";

const accentMap = {
  blue: {
    border: "hover:border-blue-400/40",
    dot: "bg-blue-400",
    chip: "border-blue-400/20 bg-blue-400/5 text-blue-300",
  },
  violet: {
    border: "hover:border-violet-400/40",
    dot: "bg-violet-400",
    chip: "border-violet-400/20 bg-violet-400/5 text-violet-300",
  },
  cyan: {
    border: "hover:border-cyan-400/40",
    dot: "bg-cyan-400",
    chip: "border-cyan-400/20 bg-cyan-400/5 text-cyan-300",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          index="02"
          label="Skills"
          title="Tools I build with"
          description="A blend of full-stack engineering and applied data analytics, sharpened through coursework, internships, and self-driven projects."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const accent = accentMap[group.accent];
            return (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className={`glass card-hover rounded-2xl p-6 ${accent.border}`}
              >
                <div className="mb-4 flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                  <h3 className="font-display text-base font-semibold text-white">
                    {group.group}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-3 py-1.5 font-mono text-xs ${accent.chip}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
