"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={
        align === "center"
          ? "text-center max-w-2xl mx-auto"
          : "text-left max-w-2xl"
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div
          className={
            align === "center"
              ? "inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[var(--holo-cyan)]"
              : "inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[var(--holo-cyan)]"
          }
        >
          <span className="h-px w-6 bg-[var(--holo-cyan)]/60" />
          {eyebrow}
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          <span className="holo-text">{title}</span>
        </h2>
        {description && (
          <p className="mt-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        )}
      </motion.div>
    </div>
  );
}

export function SectionWrapper({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
