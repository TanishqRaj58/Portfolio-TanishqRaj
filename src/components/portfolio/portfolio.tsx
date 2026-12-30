"use client";

import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Stack } from "./stack";
import { Projects } from "./projects";
import { Leadership } from "./leadership";
import { Contact } from "./contact";
import { Footer } from "./footer";
import { ResumeProvider } from "./resume-context";

export function Portfolio() {
  return (
    <ResumeProvider>
      <div className="site-canvas">
        <Navbar />
        <main>
          <Hero />
          <Stack />
          <Projects />
          <Leadership />
          <Contact />
        </main>
        <Footer />
      </div>
    </ResumeProvider>
  );
}
