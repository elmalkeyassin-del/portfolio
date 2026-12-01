"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { achievements } from "@/lib/data/portfolio";
import { SectionHeader, SectionWrapper } from "./section-header";

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements" className="relative">
      <SectionHeader
        eyebrow="Verified"
        title="Achievements"
        description="Milestones, certificates and competition results — with proof."
      />

      <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-4">
        {achievements.map((a, i) => {
          const Icon =
            (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
              a.icon
            ] || Icons.Trophy;
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-card holo-border rounded-2xl overflow-hidden group flex flex-col"
            >
              {a.image ? (
                <div className="relative h-28 sm:h-32 overflow-hidden bg-black/40">
                  <img
                    src={a.image}
                    alt={`${a.title} — preview`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
                  <div className="absolute top-2 right-2 h-7 w-7 rounded-full glass-card holo-border grid place-items-center bg-black/40 backdrop-blur">
                    <Icon className="h-3.5 w-3.5 text-[var(--holo-cyan)]" />
                  </div>
                </div>
              ) : (
                <div className="relative h-20 overflow-hidden bg-gradient-to-br from-[var(--holo-purple)]/15 via-transparent to-[var(--holo-cyan)]/15">
                  <div className="absolute inset-0 grid-overlay opacity-40" />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="h-10 w-10 rounded-lg glass-card holo-border grid place-items-center">
                      <Icon className="h-5 w-5 text-[var(--holo-cyan)]" />
                    </div>
                  </div>
                </div>
              )}
              <div className="p-4 flex-1">
                <h3 className="font-display text-sm font-semibold leading-snug">
                  {a.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">{a.org}</p>
                <p className="mt-1 font-mono text-[10px] text-[var(--holo-purple)]">
                  {a.year}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
