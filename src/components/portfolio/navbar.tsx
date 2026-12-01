"use client";

import { useEffect, useState } from "react";
import { Menu, X, Palette, Sparkles } from "lucide-react";
import { navItems, themes } from "@/lib/data/portfolio";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("about");
  const [theme, setTheme] = useState<string>("default");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "default") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const sections = navItems
        .map((n) => document.getElementById(n.id))
        .filter(Boolean) as HTMLElement[];
      const scrollY = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollY) {
          setActive(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="glass-card border-x-0 border-t-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <button
              onClick={() => go("about")}
              className="flex items-center gap-2 group"
              aria-label="Go to top"
            >
              <div className="relative h-9 w-9 rounded-md holo-border grid place-items-center">
                <Sparkles className="h-4 w-4 text-[var(--holo-cyan)]" />
              </div>
              <span className="font-display text-sm font-semibold tracking-wide holo-text">
                Portfolio
              </span>
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-md transition-all",
                    active === item.id
                      ? "text-foreground bg-white/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="glass-card holo-border rounded-md text-xs font-medium gap-2"
                  >
                    <Palette className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Change Background</span>
                    <span className="sm:hidden">Theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-56 glass-card border-white/10"
                >
                  <DropdownMenuLabel className="text-xs text-muted-foreground">
                    Pick a holographic palette
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/10" />
                  {themes.map((t) => (
                    <DropdownMenuItem
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className="gap-3 cursor-pointer focus:bg-white/5"
                    >
                      <div className="flex -space-x-1">
                        {t.swatch.map((c) => (
                          <span
                            key={c}
                            className="h-3.5 w-3.5 rounded-full border border-white/20"
                            style={{ background: c }}
                          />
                        ))}
                      </div>
                      <span className="text-sm">{t.label}</span>
                      {theme === t.id && (
                        <span className="ml-auto text-[10px] text-[var(--holo-cyan)]">
                          active
                        </span>
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-foreground"
                onClick={() => setOpen((o) => !o)}
                aria-label="Toggle navigation"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {open && (
            <nav className="lg:hidden pb-4 grid grid-cols-2 gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={cn(
                    "px-3 py-2 text-sm rounded-md transition-all text-left",
                    active === item.id
                      ? "text-foreground bg-white/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
