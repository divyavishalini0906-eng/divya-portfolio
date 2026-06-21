"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ index, label, title, description, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-14 ${align === "center" ? "text-center mx-auto max-w-2xl" : ""}`}
    >
      <div className={`mb-4 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        {index && <span className="eyebrow">{index}</span>}
        <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-transparent" />
        <span className="eyebrow">{label}</span>
      </div>
      <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-base text-slate-400">{description}</p>
      )}
    </motion.div>
  );
}
