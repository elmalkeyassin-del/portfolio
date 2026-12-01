"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data/portfolio";
import { SectionHeader, SectionWrapper } from "./section-header";

export function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials" className="relative">
      <SectionHeader
        eyebrow="Word of mouth"
        title="Testimonials"
        description="Feedback from mentors, instructors and collaborators will appear here once submitted."
      />

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-card holo-border rounded-2xl p-6 relative"
          >
            <Quote className="absolute top-4 right-4 h-8 w-8 text-[var(--holo-purple)]/30" />
            <blockquote className="text-sm text-muted-foreground leading-relaxed pr-8">
              {t.quote}
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full grid place-items-center glass-card holo-border font-display font-semibold text-sm holo-text">
                {t.initials}
              </div>
              <div>
                <p className="font-display text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </SectionWrapper>
  );
}
