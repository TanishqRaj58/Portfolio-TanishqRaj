"use client";

import { motion } from "framer-motion";
import {
  Database,
  LayoutTemplate,
  ServerCog,
  type LucideIcon,
} from "lucide-react";
import { stackGroups } from "@/lib/portfolio-data";
import { SectionHeading, fadeUp, staggerContainer } from "./primitives";

const icons: Record<string, LucideIcon> = {
  server: ServerCog,
  layout: LayoutTemplate,
  database: Database,
};

export function Stack() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="// Technical Stack"
          title="Tools I ship with"
          description="A focused toolkit for building and running production web applications end to end."
        />

        <motion.div
          className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {stackGroups.map((group) => {
            const Icon = icons[group.icon];
            return (
              <motion.article
                key={group.index}
                variants={fadeUp}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-900/60 sm:p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-500/[0.06] blur-2xl transition-opacity duration-300 group-hover:bg-cyan-500/[0.12]"
                />
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/60 text-cyan-400 transition-colors group-hover:border-cyan-500/40 group-hover:bg-cyan-500/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs tracking-[0.18em] text-slate-600">
                    {group.index}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-white">
                  {group.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-800 bg-slate-950/60 px-2 py-1 font-mono text-[10.5px] leading-4 text-slate-400 transition-colors group-hover:border-slate-700 group-hover:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
