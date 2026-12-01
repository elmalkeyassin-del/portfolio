"use client";

import dynamic from "next/dynamic";
import { Navbar } from "@/components/portfolio/navbar";
import { HeroSection } from "@/components/portfolio/hero-section";
import { EducationSection } from "@/components/portfolio/education-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { TrainingSection } from "@/components/portfolio/training-section";
import { ServicesSection } from "@/components/portfolio/services-section";
import { AchievementsSection } from "@/components/portfolio/achievements-section";
import { TestimonialsSection } from "@/components/portfolio/testimonials-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { Footer } from "@/components/portfolio/footer";

// Load the heavy 3D projects section client-side only to keep SSR clean.
const ProjectsSection = dynamic(
  () =>
    import("@/components/portfolio/projects-section").then(
      (m) => m.ProjectsSection
    ),
  {
    ssr: false,
    loading: () => (
      <div className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[var(--holo-cyan)]">
              <span className="h-px w-6 bg-[var(--holo-cyan)]/60" />
              Showcase
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              <span className="holo-text">Projects — Orbital Map</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-sm sm:text-base">
              Loading the 3D crystal scene…
            </p>
            <div className="mt-8 mx-auto h-64 w-64 rounded-full border-2 border-dashed border-[var(--holo-purple)]/30 animate-spin" style={{ animationDuration: "8s" }} />
          </div>
        </div>
      </div>
    ),
  }
);

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <EducationSection />
        <SkillsSection />
        <TrainingSection />
        <ServicesSection />
        <ProjectsSection />
        <AchievementsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
