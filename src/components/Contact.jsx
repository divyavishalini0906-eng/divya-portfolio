"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/content";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (data) => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.message || "Something went wrong");
      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Unable to send message. Please try again.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 outline-none transition-colors focus:border-cyan-400/50";

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          index="07"
          label="Contact"
          title="Let's build something together"
          description="Have a role, project, or idea in mind? My inbox is open."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact info */}
          <div className="flex flex-col gap-4">
            {[
              { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
              { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
              { icon: MapPin, label: "Location", value: profile.location, href: null },
            ].map(({ icon: Icon, label, value, href }) => {
              const content = (
                <div className="glass card-hover flex items-center gap-4 rounded-xl p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/5">
                    <Icon size={17} className="text-blue-300" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      {label}
                    </p>
                    <p className="text-sm text-slate-200">{value}</p>
                  </div>
                </div>
              );
              return href ? (
                <a key={label} href={href} className="cursor-hover block">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass-bright relative overflow-hidden rounded-2xl p-7 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[320px] flex-col items-center justify-center gap-4 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.1 }}
                  >
                    <CheckCircle2 size={52} className="text-emerald-400" />
                  </motion.div>
                  <div>
                    <p className="font-display text-lg font-semibold text-white">
                      Message sent
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Thanks for reaching out — I&apos;ll get back to you soon.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-5"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">
                        Name
                      </label>
                      <input
                        id="name"
                        className={inputClass}
                        placeholder="Your name"
                        {...register("name", { required: "Name is required" })}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        className={inputClass}
                        placeholder="you@example.com"
                        {...register("email", {
                          required: "Email is required",
                          pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
                        })}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">
                      Subject
                    </label>
                    <input
                      id="subject"
                      className={inputClass}
                      placeholder="What's this about?"
                      {...register("subject", { required: "Subject is required" })}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className={`${inputClass} resize-none`}
                      placeholder="Tell me a bit about your project or opportunity..."
                      {...register("message", { required: "Message is required" })}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.message.message}</p>
                    )}
                  </div>

                  {status === "error" && (
                    <p className="rounded-lg border border-rose-400/20 bg-rose-400/5 px-4 py-2.5 text-sm text-rose-300">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="cursor-hover inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-transform hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
