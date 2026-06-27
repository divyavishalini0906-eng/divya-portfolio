"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, FolderGit2 } from "lucide-react";
import ParticleBackground from "./ParticleBackground";
import TypingText from "./TypingText";
import { profile } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
      style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a0000 50%, #0a0a0a 100%)" }}
    >
      <div className="absolute inset-0 grid-backdrop opacity-40" aria-hidden="true" />
      <div className="absolute -left-32 top-16 h-96 w-96 rounded-full blur-[120px]" style={{ background: "rgba(220,38,38,0.2)" }} aria-hidden="true" />
      <div className="absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full blur-[130px]" style={{ background: "rgba(185,28,28,0.2)" }} aria-hidden="true" />
      <ParticleBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="eyebrow mb-5" style={{ color: "#ef4444" }}>
            {"// welcome to my portfolio"}
          </motion.p>

          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1} className="text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span style={{ background: "linear-gradient(90deg, #ef4444, #dc2626, #ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {profile.name}
            </span>
          </motion.h1>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2} className="mt-5 flex h-9 items-center font-mono text-lg text-slate-300 sm:text-xl">
            <span className="mr-2" style={{ color: "#ef4444" }}>&gt;</span>
            <TypingText words={profile.roles} className="text-slate-100" />
          </motion.div>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-6 max-w-lg text-base leading-relaxed text-slate-400">
            {profile.summary}
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-9 flex flex-wrap items-center gap-4">
            
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
              style={{ background: "linear-gradient(90deg, #dc2626, #ef4444)", boxShadow: "0 8px 30px rgba(220,38,38,0.35)" }}
            >
              <FolderGit2 size={17} />
              View Projects
            </a>
            
              href="/resume/Divya_Vishalini_Resume.pdf"
              download="Divya_Vishalini_Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition-colors hover:bg-white/10"
              style={{ borderColor: "rgba(220,38,38,0.4)", background: "rgba(220,38,38,0.08)" }}
            >
              <Download size={17} className="transition-transform group-hover:translate-y-0.5" />
              Download Resume
            </a>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={5} className="mt-12 flex items-center gap-8 font-mono text-xs uppercase tracking-wider text-slate-500">
            <span>CGPA {profile.cgpa}</span>
            <span className="h-1 w-1 rounded-full bg-red-800" />
            <span>Grad. {profile.graduation}</span>
            <span className="h-1 w-1 rounded-full bg-red-800" />
            <span>CSE Student</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md flex flex-col items-center gap-6"
        >
          <div className="relative">
            <div className="rounded-full p-1" style={{ background: "linear-gradient(135deg, #dc2626, #ef4444, #7f1d1d)" }}>
              <div className="rounded-full overflow-hidden h-40 w-40 border-4 border-black">
                <img src="/profile.png" alt="Divya Vishalini S T" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 rounded-full px-3 py-1 text-xs font-mono font-semibold text-white" style={{ background: "linear-gradient(90deg, #dc2626, #ef4444)" }}>
              Open to work ✦
            </div>
          </div>

          <div className="w-full rounded-2xl p-1" style={{ background: "linear-gradient(135deg, #dc2626, #7f1d1d)", boxShadow: "0 0 40px rgba(220,38,38,0.2)" }}>
            <div className="rounded-xl" style={{ background: "#0a0a0a" }}>
              <div className="flex items-center gap-2 border-b px-4 py-3" style={{ borderColor: "rgba(220,38,38,0.2)" }}>
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-500">whoami.sh</span>
              </div>
              <div className="space-y-2.5 p-5 font-mono text-[13px] leading-relaxed text-slate-300">
                <p><span style={{ color: "#ef4444" }}>$</span> whoami</p>
                <p className="text-slate-100">{profile.name}</p>
                <p className="pt-2"><span style={{ color: "#ef4444" }}>$</span> cat education.txt</p>
                <p className="text-slate-400">{profile.college}</p>
                <p className="text-slate-400">CGPA: {profile.cgpa} &middot; Class of {profile.graduation}</p>
                <p className="pt-2"><span style={{ color: "#ef4444" }}>$</span> ls skills/</p>
                <p className="flex flex-wrap gap-x-2" style={{ color: "#f87171" }}>
                  <span>react.js</span><span>node.js</span><span>python</span><span>power-bi</span><span>mongodb</span>
                </p>
                <p className="pt-2"><span style={{ color: "#ef4444" }}>$</span> status --current</p>
                <p className="flex items-center gap-2 text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Open to opportunities
                </p>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-6 top-0 hidden rounded-xl px-4 py-2.5 sm:block"
            style={{ background: "rgba(20,0,0,0.8)", border: "1px solid rgba(220,38,38,0.3)", backdropFilter: "blur(10px)" }}
          >
            <p className="font-mono text-[11px] text-slate-400">Internship</p>
            <p className="text-sm font-semibold text-white">Data Analyst</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-6 -left-6 hidden rounded-xl px-4 py-2.5 sm:block"
            style={{ background: "rgba(20,0,0,0.8)", border: "1px solid rgba(220,38,38,0.3)", backdropFilter: "blur(10px)" }}
          >
            <p className="font-mono text-[11px] text-slate-400">Projects</p>
            <p className="text-sm font-semibold text-white">4+ Shipped</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => { e.preventDefault(); document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" }); }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 hover:text-red-400"
        style={{ color: "#6b7280" }}
        aria-label="Scroll to About section"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}