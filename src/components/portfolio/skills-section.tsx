"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { skillGroups } from "@/lib/data/portfolio";
import { SectionHeader, SectionWrapper } from "./section-header";

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="relative">
      <SectionHeader
        eyebrow="Toolkit"
        title="Skills & Core Competencies"
        description="Languages, libraries, ML techniques and domain knowledge I use day-to-day."
      />

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skillGroups.map((group, gi) => {
          const Icon =
            (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
              group.icon
            ] || Icons.Sparkles;
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="glass-card holo-border rounded-2xl p-5"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg glass-card grid place-items-center holo-border">
                  <Icon className="h-5 w-5 text-[var(--holo-cyan)]" />
                </div>
                <h3 className="font-display text-sm font-semibold">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-foreground/90">{skill.name}</span>
                      <span className="font-mono text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--holo-cyan), var(--holo-purple), var(--holo-magenta))",
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
