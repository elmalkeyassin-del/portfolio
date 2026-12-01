"use client";

import { Sparkles, Heart } from "lucide-react";
import { profile } from "@/lib/data/portfolio";
import { navItems } from "@/lib/data/portfolio";

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-white/10">
      <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md holo-border grid place-items-center">
                <Sparkles className="h-4 w-4 text-[var(--holo-cyan)]" />
              </div>
              <span className="font-display text-sm font-semibold holo-text">
                {profile.name}
              </span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground max-w-xs leading-relaxed">
              {profile.tagline}
            </p>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Sections
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Quick contact
            </p>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {profile.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="h-3 w-3 text-[var(--holo-magenta)]" /> using Next.js, R3F and Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
}
