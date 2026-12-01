"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { services } from "@/lib/data/portfolio";
import { SectionHeader, SectionWrapper } from "./section-header";

export function ServicesSection() {
  return (
    <SectionWrapper id="services" className="relative">
      <SectionHeader
        eyebrow="What I do"
        title="Services"
        description="End-to-end data work — from raw, messy inputs all the way to a model and a visual story."
      />

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((service, i) => {
          const Icon =
            (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
              service.icon
            ] || Icons.Sparkles;
          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card holo-border rounded-2xl p-5 group relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[var(--holo-purple)]/15 blur-2xl group-hover:bg-[var(--holo-purple)]/30 transition-colors" />
              <div className="relative">
                <div className="h-11 w-11 rounded-lg glass-card holo-border grid place-items-center">
                  <Icon className="h-5 w-5 text-[var(--holo-cyan)]" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      className="text-[11px] font-mono text-muted-foreground flex items-center gap-2"
                    >
                      <span className="h-1 w-1 rounded-full bg-[var(--holo-cyan)]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
