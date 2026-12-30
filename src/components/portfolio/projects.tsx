"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "@/lib/portfolio-data";
import { SectionHeading, fadeUp, staggerContainer } from "./primitives";

export function Projects() {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="// Selected Engineering Work"
          title="Featured Projects"
          description="Systems built for real operational constraints — tenant isolation, transactional money movement, and live sensor data."
        />

        <motion.div
          className="mt-12 space-y-5 sm:space-y-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={fadeUp}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-900/55 hover:shadow-[0_14px_44px_-18px_rgba(34,211,238,0.28)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-8">
        <div className="lg:col-span-8">
          <span className="inline-flex items-center rounded-full border border-cyan-500/25 bg-cyan-500/[0.07] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">
            {project.tag}
          </span>

          <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">
            {project.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            {project.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-800 bg-slate-950/50 px-2 py-1 font-mono text-[10.5px] leading-4 text-slate-400"
              >
                {tech}
              </span>
            ))}
          </div>

          <ul className="mt-6 space-y-2.5">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-[13px] leading-relaxed text-slate-400">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-sm bg-cyan-500/70" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <div className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-950/50 p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Metrics
            </p>
            <dl className="mt-3 divide-y divide-slate-800/80">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-500">
                    {metric.label}
                  </dt>
                  <dd className="font-heading text-sm font-semibold tracking-tight text-emerald-300">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-col gap-2 pt-4">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-cyan-300"
                >
                  Live Demo
                  <ExternalLink className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              )}
              <a
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900/40 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
                Source Code
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
