"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
} from "lucide-react";
import { profile, proofPoints } from "@/lib/portfolio-data";
import { fadeUp, staggerContainer } from "./primitives";
import { useResume } from "./resume-context";

export function Hero() {
  const { openResume } = useResume();

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pt-32 pb-16 sm:px-6 sm:pt-36 lg:px-8 lg:pt-40 lg:pb-20"
    >
      <motion.div
        className="mx-auto flex max-w-6xl flex-col items-center text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp}>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/[0.07] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-emerald-300 sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Full-Stack / Backend Internships
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="mt-7 max-w-4xl font-heading text-[2rem] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl sm:leading-[1.08] lg:text-[3.6rem]"
        >
          Full-Stack <span className="text-cyan-400">MERN</span> Developer
          building systems that hold up in production.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px] sm:leading-7"
        >
          I&apos;m {profile.name}, a B.Tech CSE undergrad at BIT Sindri. I
          engineer multi-tenant web applications, ACID-safe APIs, and clean React
          interfaces—backed by consistent Java DSA practice and community
          leadership.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_35px_-8px_rgba(34,211,238,0.6)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_45px_-6px_rgba(34,211,238,0.7)]"
          >
            Explore Projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={openResume}
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:text-cyan-300"
          >
            <FileText className="h-4 w-4" />
            View Resume
          </button>
          <span className="mx-1 hidden h-6 w-px bg-slate-800 sm:block" />
          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900/50 text-slate-300 backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:text-cyan-300"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900/50 text-slate-300 backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:text-cyan-300"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
          </div>
        </motion.div>

        <motion.dl
          className="mt-14 grid w-full max-w-3xl grid-cols-2 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-md sm:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          {proofPoints.map((point, index) => (
            <motion.div
              key={point.label}
              variants={fadeUp}
              className={[
                "px-4 py-4 text-center sm:px-5 sm:py-5",
                index % 2 === 0 ? "border-r border-slate-800/80" : "",
                index < 2 ? "border-b border-slate-800/80 sm:border-b-0" : "",
                "sm:border-r sm:border-slate-800/80 sm:last:border-r-0",
              ].join(" ")}
            >
              <dt className="sr-only">{point.label}</dt>
              <dd className="font-heading text-base font-semibold tracking-tight text-white sm:text-lg">
                {point.value}
              </dd>
              <dd className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-slate-500 sm:text-[10px]">
                {point.label}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
