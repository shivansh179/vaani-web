"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { mailto, site } from "@/lib/site";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-serif text-[24px] font-medium tracking-tight">{site.name}</span>
      <span className="font-hindi text-[15px] text-muted">{site.nameHindi}</span>
    </span>
  );
}

const LINKS = [
  ["How it works", "/#how"],
  ["Languages", "/#languages"],
  ["Privacy", "/#privacy"],
  ["Pricing", "/#pricing"],
] as const;

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-paper/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-6">
        <Link href="/" aria-label="Vaani home">
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="text-[15px] text-ink-2 transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={mailto("Vaani early access")}
          className="rounded-full bg-ink px-4 py-2 text-[14px] font-medium text-paper transition-transform duration-300 hover:-translate-y-px"
        >
          Request access
        </a>
      </div>
    </motion.header>
  );
}
