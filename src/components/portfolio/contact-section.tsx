"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  Linkedin,
  Github,
  Send,
} from "lucide-react";
import { profile } from "@/lib/data/portfolio";
import { SectionHeader, SectionWrapper } from "./section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill in all fields before sending.");
      return;
    }
    setSending(true);
    // Simulated submit — replace with your real endpoint or mailto handler.
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    toast.success("Thanks! Your message has been queued.");
    setName("");
    setEmail("");
    setMessage("");
  };

  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.contact.phone,
      href: `tel:${profile.contact.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: profile.contact.whatsapp,
      href: `https://wa.me/${profile.contact.whatsapp.replace(/[^0-9]/g, "")}`,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: profile.contact.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "See my code",
      href: profile.contact.github,
    },
  ];

  return (
    <SectionWrapper id="contact" className="relative">
      <SectionHeader
        eyebrow="Reach out"
        title="Contact"
        description="Open to internship opportunities, collaboration on aviation or data-science projects, and student initiatives."
      />

      <div className="mt-14 grid lg:grid-cols-2 gap-8">
        {/* Channels */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="glass-card holo-border rounded-2xl p-6 sm:p-8"
        >
          <h3 className="font-display text-lg font-semibold">Direct channels</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Pick whatever is easiest for you. The contact info shown here is a
            placeholder — replace it in{" "}
            <code className="font-mono text-[11px] bg-white/5 px-1.5 py-0.5 rounded">
              src/lib/data/portfolio.ts
            </code>{" "}
            with your real details.
          </p>

          <ul className="mt-6 space-y-3">
            {channels.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="h-10 w-10 rounded-lg glass-card holo-border grid place-items-center">
                      <Icon className="h-4 w-4 text-[var(--holo-cyan)]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                        {c.label}
                      </p>
                      <p className="text-sm font-medium truncate">{c.value}</p>
                    </div>
                    <Send className="h-3.5 w-3.5 text-muted-foreground group-hover:text-[var(--holo-cyan)] transition-colors" />
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={onSubmit}
          className="glass-card holo-border rounded-2xl p-6 sm:p-8 space-y-4"
        >
          <h3 className="font-display text-lg font-semibold">Send a message</h3>
          <div className="grid gap-2">
            <label htmlFor="name" className="text-xs text-muted-foreground">
              Your name
            </label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="glass-card border-white/10 bg-white/5"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-xs text-muted-foreground">
              Email
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              className="glass-card border-white/10 bg-white/5"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="message" className="text-xs text-muted-foreground">
              Message
            </label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, role or question…"
              rows={5}
              className="glass-card border-white/10 bg-white/5 resize-none"
            />
          </div>
          <Button
            type="submit"
            disabled={sending}
            className="w-full holo-border holo-glow bg-[var(--holo-purple)]/25 hover:bg-[var(--holo-purple)]/35 text-foreground"
          >
            {sending ? "Sending…" : "Send message"}
            <Send className="ml-2 h-4 w-4" />
          </Button>
        </motion.form>
      </div>
    </SectionWrapper>
  );
}
