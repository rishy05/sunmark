"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBlob = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 48]);
  const yBlobSecondary = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduceMotion ? 0 : 24]
  );

  return (
    <section
      ref={ref}
      id="home"
      className="relative overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-28"
      aria-labelledby="hero-heading"
    >
      {/* Soft blue → green wash + optional texture feel */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-blue-soft/35 via-white to-brand-green-soft/30"
        aria-hidden
      />
      <motion.div
        style={{ y: yBlob }}
        className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-brand-gold-soft/20 blur-3xl"
        aria-hidden
      />
      <motion.div
        style={{ y: yBlobSecondary }}
        className="pointer-events-none absolute -left-16 bottom-1/4 h-64 w-64 rounded-full bg-brand-blue-soft/25 blur-3xl"
        aria-hidden
      />

      {/* Subtle globe rings (decorative, low contrast) */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(90vw,520px)] w-[min(90vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-blue/10 opacity-60"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(70vw,400px)] w-[min(70vw,400px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-green/10 opacity-50"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-medium tracking-wide text-brand-slate/70">
            Sustainable Packaging | Global Paper Trading | Industry Expertise
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-balance text-3xl font-semibold tracking-tight text-brand-blue sm:text-4xl md:text-5xl"
          >
            Driving the Future of Sustainable Packaging
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brand-slate/80">
            Chennai-based partner for eco-friendly packaging, global paper
            sourcing, and hands-on industry consultancy—aligned with circular,
            plastic-free futures.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#solutions"
              className="inline-flex rounded-xl bg-brand-blue/90 px-6 py-3 text-sm font-medium text-white shadow-sm shadow-brand-blue/10 transition hover:bg-brand-blue"
            >
              Explore Solutions
            </Link>
            <Link
              href="#contact"
              className="inline-flex rounded-xl border border-brand-blue/20 bg-white/80 px-6 py-3 text-sm font-medium text-brand-blue transition hover:border-brand-green/30 hover:bg-brand-green-soft/20"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
