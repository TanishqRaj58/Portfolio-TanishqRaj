"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { fadeUp } from "./primitives";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const emptyForm: FormState = { name: "", email: "", message: "" };

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    setForm(emptyForm);
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <motion.div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/50 to-slate-950/80 p-6 backdrop-blur-md sm:p-10 lg:p-12"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[26rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-56 w-72 rounded-full bg-emerald-500/10 blur-3xl"
        />

        <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              // Contact
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              I&apos;m actively seeking Full-Stack MERN and Backend internships
              where I can own real systems — APIs, data integrity, and interfaces
              that hold up in production. If that sounds like your team, let&apos;s
              talk.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/60 text-cyan-400">
                  <MapPin className="h-4 w-4" />
                </span>
                {profile.location}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <span className="font-mono text-xs sm:text-[13px]">
                    {profile.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 font-mono text-[11px] font-medium text-slate-300 transition-all hover:border-cyan-500/40 hover:text-cyan-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-950/60 text-slate-300 transition-all hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <Github className="h-[18px] w-[18px]" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-950/60 text-slate-300 transition-all hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5 sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" htmlFor="contact-name">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, name: event.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-500/60 focus:outline-none"
                />
              </Field>
              <Field label="Email" htmlFor="contact-email">
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, email: event.target.value }))
                  }
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-500/60 focus:outline-none"
                />
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Message" htmlFor="contact-message">
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, message: event.target.value }))
                  }
                  placeholder="Tell me about the role or project..."
                  className="w-full resize-none rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-500/60 focus:outline-none"
                />
              </Field>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-all hover:bg-cyan-300"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>

            {sent && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-2 text-center font-mono text-[11px] text-emerald-300"
                role="status"
              >
                <Check className="h-3.5 w-3.5" />
                Message noted — thanks! I&apos;ll get back to you soon.
              </motion.p>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
