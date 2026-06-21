"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications } from "@/data/content";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          index="06"
          label="Achievements"
          title="Certifications & learning"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className="glass card-hover flex items-start gap-4 rounded-2xl p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/5">
                <Award size={19} className="text-violet-300" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold leading-snug text-white">
                  {cert.title}
                </h3>
                {(cert.issuer || cert.year) && (
                  <p className="mt-1.5 font-mono text-xs text-slate-500">
                    {[cert.issuer, cert.year].filter(Boolean).join(" \u00b7 ")}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
