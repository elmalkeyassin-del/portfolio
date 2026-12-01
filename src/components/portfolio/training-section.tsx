"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data/portfolio";
import { SectionHeader, SectionWrapper } from "./section-header";
import { Badge } from "@/components/ui/badge";

export function TrainingSection() {
  return (
    <SectionWrapper id="training" className="relative">
      <SectionHeader
        eyebrow="Journey"
        title="Training & Experience"
        description="Professional development programmes and applied training that shaped my hands-on ML practice."
      />

      <div className="mt-14 relative">
        {/* timeline rail */}
        <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--holo-purple)] via-[var(--holo-cyan)] to-[var(--holo-magenta)] opacity-40" />

        <ol className="space-y-6">
          {experience.map((item, i) => (
            <motion.li
              key={item.role}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-12 sm:pl-16"
            >
              {/* node */}
              <div className="absolute left-0 sm:left-2 top-1 h-8 w-8 rounded-full glass-card holo-border grid place-items-center">
                <Briefcase className="h-3.5 w-3.5 text-[var(--holo-cyan)]" />
              </div>

              <article className="glass-card holo-border rounded-2xl p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-[var(--holo-purple)] font-medium mt-0.5">
                  {item.org}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <Badge
                      key={t}
                      variant="outline"
                      className="text-[10px] font-mono uppercase tracking-wider border-white/15 text-muted-foreground"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
