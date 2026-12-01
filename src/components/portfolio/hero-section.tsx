"use client";

import { motion } from "framer-motion";
import { BrainCircuit, MapPin, GraduationCap, ArrowDown } from "lucide-react";
import { profile, stats } from "@/lib/data/portfolio";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* animated grid + glows */}
      <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[var(--holo-purple)]/20 blur-3xl pointer-events-none animate-pulse" />
      <div
        className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[var(--holo-cyan)]/15 blur-3xl pointer-events-none animate-pulse"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card holo-border text-xs font-mono uppercase tracking-wider text-[var(--holo-cyan)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--holo-cyan)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--holo-cyan)]" />
            </span>
            Available for internships · 2026
          </div>

          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            <span className="block text-foreground">Hi, I&apos;m</span>
            <span className="block holo-text">{profile.name}</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[var(--holo-purple)]" />
              {profile.yearOfStudy}
            </span>
            <span className="inline-flex items-center gap-2">
              <BrainCircuit className="h-4 w-4 text-[var(--holo-cyan)]" />
              Specialisation: {profile.specialization}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--holo-magenta)]" />
              {profile.location}
            </span>
          </div>

          <p className="mt-6 text-sm sm:text-base text-muted-foreground/90 leading-relaxed max-w-2xl">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              className="holo-border holo-glow bg-[var(--holo-purple)]/20 hover:bg-[var(--holo-purple)]/30 text-foreground"
            >
              <a href="#projects">
                Explore projects
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="glass-card holo-border text-foreground hover:bg-white/5"
            >
              <a href="#contact">Get in touch</a>
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass-card holo-border rounded-lg p-3"
              >
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mt-1 font-display text-xl font-semibold holo-text">
                  {s.value}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 order-1 lg:order-2"
        >
          <HolographicAvatar />
        </motion.div>
      </div>
    </section>
  );
}

function HolographicAvatar() {
  return (
    <div className="relative mx-auto w-full max-w-sm aspect-square">
      {/* outer rings */}
      <div className="absolute inset-0 rounded-full border border-white/5" />
      <div className="absolute inset-4 rounded-full border border-[var(--holo-purple)]/20" />
      <div
        className="absolute inset-8 rounded-full border-2 border-dashed border-[var(--holo-cyan)]/30"
        style={{ animation: "orbit-spin 40s linear infinite" }}
      />
      <div
        className="absolute inset-12 rounded-full border border-[var(--holo-magenta)]/20"
        style={{ animation: "orbit-spin 60s linear infinite reverse" }}
      />

      {/* glow core */}
      <div className="absolute inset-16 rounded-full bg-gradient-to-br from-[var(--holo-purple)]/40 via-[var(--holo-violet)]/30 to-[var(--holo-cyan)]/40 blur-2xl" />

      {/* avatar photo with holographic ring */}
      <div className="absolute inset-16 rounded-full overflow-hidden glass-card holo-border holo-glow">
        <img
          src={profile.photo}
          alt={`${profile.name} — formal portrait`}
          className="h-full w-full object-cover object-center"
          loading="eager"
        />
        {/* holographic overlay gradient on the photo */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-overlay"
          style={{
            background:
              "linear-gradient(135deg, rgba(168, 85, 247, 0.25), transparent 40%, rgba(34, 211, 238, 0.2))",
          }}
        />
        {/* subtle inner ring */}
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10 pointer-events-none" />
      </div>

      {/* floating dots */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i * Math.PI) / 2;
        const radius = 48;
        const x = 50 + Math.cos(angle) * radius;
        const y = 50 + Math.sin(angle) * radius;
        const colors = [
          "var(--holo-purple)",
          "var(--holo-cyan)",
          "var(--holo-magenta)",
          "var(--holo-violet)",
        ];
        return (
          <div
            key={i}
            className="absolute h-3 w-3 rounded-full"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              background: colors[i],
              boxShadow: `0 0 12px ${colors[i]}`,
              animation: "float-y 3s ease-in-out infinite",
              animationDelay: `${i * 0.4}s`,
            }}
          />
        );
      })}
    </div>
  );
}
