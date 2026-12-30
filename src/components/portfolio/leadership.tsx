"use client";

import { motion } from "framer-motion";
import { Briefcase, Trophy } from "lucide-react";
import { achievements, leadership } from "@/lib/portfolio-data";
import { SectionHeading, fadeUp, staggerContainer } from "./primitives";

export function Leadership() {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="// Leadership & Achievements"
          title="Leading teams, competing hard"
          description="Community roles and competitive milestones that shaped how I build and collaborate."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <motion.div
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-md sm:p-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/60 text-cyan-400">
                <Briefcase className="h-4.5 w-4.5" />
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold tracking-tight text-white">
                  Leadership
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Community & Execution
                </p>
              </div>
            </div>

            <motion.ol
              className="relative mt-6 space-y-6 border-l border-slate-800 pl-5"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              {leadership.map((item) => (
                <motion.li key={item.role} variants={fadeUp} className="relative">
                  <span className="absolute -left-[1.6rem] top-0.5 flex h-3 w-3 items-center justify-center rounded-full border border-cyan-500/50 bg-[#07090E]">
                    <span className="h-1 w-1 rounded-full bg-cyan-400" />
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h4 className="text-sm font-semibold text-slate-100">
                      {item.role}
                    </h4>
                    <span className="font-mono text-[10.5px] text-slate-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-cyan-400/90">
                    {item.org}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </motion.li>
              ))}
            </motion.ol>
          </motion.div>

          <motion.div
            id="achievements"
            className="scroll-mt-24 rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-md sm:p-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/60 text-emerald-400">
                <Trophy className="h-4.5 w-4.5" />
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold tracking-tight text-white">
                  Achievements
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Hackathons & Competitions
                </p>
              </div>
            </div>

            <motion.ul
              className="mt-6 space-y-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              {achievements.map((item) => (
                <motion.li
                  key={item.title}
                  variants={fadeUp}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-4 transition-colors hover:border-emerald-500/30 hover:bg-slate-950/70"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h4 className="text-[13px] font-semibold leading-snug text-slate-100">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-emerald-400/80">
                    {item.meta}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
