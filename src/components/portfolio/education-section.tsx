"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { education } from "@/lib/data/portfolio";
import { SectionHeader, SectionWrapper } from "./section-header";
import { Badge } from "@/components/ui/badge";

export function EducationSection() {
  return (
    <SectionWrapper id="education" className="relative">
      <SectionHeader
        eyebrow="Path"
        title="Education & Certificates"
        description="Academic background and verified credentials — degree, certifications and certificates of appreciation."
      />

      <div className="mt-14 grid md:grid-cols-2 gap-5">
        {education.map((item, i) => {
          const Icon =
            item.kind === "degree"
              ? Icons.GraduationCap
              : Icons.BadgeCheck;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card holo-border rounded-2xl overflow-hidden relative group flex flex-col"
            >
              {item.image ? (
                <div className="relative h-48 sm:h-56 overflow-hidden bg-black/40">
                  <img
                    src={item.image}
                    alt={`${item.title} — certificate`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
                  <div className="absolute top-3 right-3">
                    <Badge
                      variant="outline"
                      className="text-[10px] uppercase tracking-wider border-[var(--holo-cyan)]/40 text-[var(--holo-cyan)] bg-black/50 backdrop-blur"
                    >
                      {item.kind}
                    </Badge>
                  </div>
                </div>
              ) : (
                <div className="relative h-32 overflow-hidden bg-gradient-to-br from-[var(--holo-purple)]/15 via-transparent to-[var(--holo-cyan)]/15">
                  <div className="absolute inset-0 grid-overlay opacity-40" />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="h-16 w-16 rounded-2xl glass-card holo-border grid place-items-center">
                      <GraduationIcon kind={item.kind} />
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge
                      variant="outline"
                      className="text-[10px] uppercase tracking-wider border-[var(--holo-cyan)]/40 text-[var(--holo-cyan)] bg-black/50 backdrop-blur"
                    >
                      {item.kind}
                    </Badge>
                  </div>
                </div>
              )}

              <div className="p-6 flex-1">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-lg glass-card grid place-items-center shrink-0 holo-border">
                    <Icon className="h-4 w-4 text-[var(--holo-cyan)]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-semibold text-foreground leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--holo-purple)] font-medium">
                      {item.org}
                    </p>
                    <p className="mt-0.5 text-xs font-mono text-muted-foreground">
                      {item.period}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

function GraduationIcon({ kind }: { kind: "degree" | "certificate" }) {
  if (kind === "degree") return <Icons.GraduationCap className="h-6 w-6 text-[var(--holo-cyan)]" />;
  return <Icons.BadgeCheck className="h-6 w-6 text-[var(--holo-cyan)]" />;
}
