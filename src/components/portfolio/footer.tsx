import { profile } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-500/40 bg-cyan-500/10 font-heading text-[11px] font-bold text-cyan-300">
            TR
          </span>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {profile.name}. Built with React,
            Tailwind CSS &amp; Framer Motion.
          </p>
        </div>
        <a
          href="#top"
          className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 transition-colors hover:text-cyan-400"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
