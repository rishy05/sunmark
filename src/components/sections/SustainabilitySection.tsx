"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { SectionShell } from "@/components/ui/SectionShell";

const items = [
  {
    title: "Biodegradable packaging",
    Icon: function LeafIcon() {
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path
            d="M12 22C12 22 4 16 4 9C4 5 7 2 11 2C11 6 12 8 12 8C12 8 13 6 13 2C17 2 20 5 20 9C20 16 12 22 12 22Z"
            fill="currentColor"
            className="text-brand-green/75"
          />
        </svg>
      );
    },
  },
  {
    title: "Compostable materials",
    Icon: function CycleIcon() {
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path
            d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"
            fill="currentColor"
            className="text-brand-green/70"
          />
        </svg>
      );
    },
  },
  {
    title: "Plastic-free alternatives",
    Icon: function BoxIcon() {
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path
            d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="text-brand-blue/55"
          />
          <path
            d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="text-brand-blue/55"
          />
        </svg>
      );
    },
  },
  {
    title: "Circular economy focus",
    Icon: function OrbitIcon() {
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-brand-gold-soft/70"
          />
          <circle cx="12" cy="12" r="3" fill="currentColor" className="text-brand-gold-soft/60" />
          <circle cx="19" cy="8" r="2" fill="currentColor" className="text-brand-blue/40" />
        </svg>
      );
    },
  },
] as const;

const cardSurfaces = [
  "border-brand-blue/12 bg-gradient-to-b from-brand-blue-soft/45 to-white/88",
  "border-brand-green/12 bg-gradient-to-b from-brand-green-soft/42 to-white/88",
  "border-brand-gold-soft/50 bg-gradient-to-b from-brand-gold-soft/38 to-white/90",
  "border-brand-blue/10 bg-gradient-to-br from-brand-green-soft/28 via-brand-blue-soft/25 to-white/90",
] as const;

function IconFrame({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green-soft/25"
      whileHover={
        reduceMotion ? undefined : { scale: 1.04, transition: { duration: 0.2 } }
      }
      aria-hidden
    >
      {children}
    </motion.div>
  );
}

export function SustainabilitySection() {
  return (
    <SectionShell
      id="sustainability"
      className="bg-gradient-to-b from-brand-blue-soft/18 via-brand-green-soft/28 to-brand-gold-soft/18"
      aria-labelledby="sustainability-heading"
    >
      <FadeInWhenVisible>
        <h2
          id="sustainability-heading"
          className="text-center text-2xl font-semibold tracking-tight text-brand-blue sm:text-3xl"
        >
          Sustainability at our core
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-brand-slate/75">
          We help businesses move toward circular, environmentally responsible
          packaging—without sacrificing performance.
        </p>
      </FadeInWhenVisible>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => {
          const ItemIcon = item.Icon;
          return (
            <FadeInWhenVisible key={item.title} delay={i * 0.05}>
              <li
                className={`flex flex-col items-center rounded-xl border px-4 py-6 text-center shadow-sm ${cardSurfaces[i % cardSurfaces.length]}`}
              >
                <IconFrame>
                  <ItemIcon />
                </IconFrame>
                <p className="mt-4 text-sm font-medium text-brand-slate/90">
                  {item.title}
                </p>
              </li>
            </FadeInWhenVisible>
          );
        })}
      </ul>
    </SectionShell>
  );
}
