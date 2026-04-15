"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { SectionShell } from "@/components/ui/SectionShell";

const verticals = [
  {
    id: "solutions",
    title: "Sustainable Packaging Solutions",
    tagline: "Replacing Plastic. Restoring Nature.",
    points: [
      "Cup stock paper, bottom reels, OGR paper",
      "100% plastic-free, compostable, food-safe",
      "CPCB-aligned alternatives to LDPE and single-use plastics",
    ],
  },
  {
    id: "trading",
    title: "Global Paper Trading",
    tagline: "Connecting Markets. Delivering Quality.",
    points: [
      "Kraft, Duplex, FBB, SBS, WTKL",
      "Markets: India, Vietnam, Southeast Asia",
      "Trusted sourcing for converters, printers, and packaging firms",
    ],
  },
  {
    id: "consultancy",
    title: "Industry Consultancy",
    tagline: "From Concept to Conversion Excellence",
    points: [
      "Mill setup, cost optimization, product development",
      "Market expansion & export strategy",
      "Practical, industry-driven engagement focused on results",
    ],
  },
] as const;

/** Soft tinted surfaces so vertical cards feel distinct but still corporate-quiet. */
const cardSurfaces = [
  "border-brand-blue/12 bg-gradient-to-br from-brand-blue-soft/55 via-white/92 to-brand-blue-soft/18",
  "border-brand-green/12 bg-gradient-to-br from-brand-green-soft/50 via-white/92 to-brand-green-soft/22",
  "border-brand-gold-soft/55 bg-gradient-to-br from-brand-gold-soft/40 via-white/93 to-brand-blue-soft/20",
] as const;

export function BusinessVerticalsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell
      id="verticals"
      className="bg-gradient-to-b from-brand-blue-soft/32 via-brand-gold-soft/14 to-brand-green-soft/26"
      aria-labelledby="verticals-heading"
    >
      <FadeInWhenVisible>
        <h2
          id="verticals-heading"
          className="text-center text-2xl font-semibold tracking-tight text-brand-blue sm:text-3xl"
        >
          Our business verticals
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-brand-slate/75">
          Packaging innovation, global paper supply, and expert guidance—one
          partner for sustainable growth.
        </p>
      </FadeInWhenVisible>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {verticals.map((card, index) => (
          <FadeInWhenVisible key={card.id} delay={index * 0.06}>
            <motion.article
              id={card.id}
              className={`flex h-full flex-col rounded-xl border p-6 shadow-sm transition-shadow hover:shadow-md ${cardSurfaces[index]}`}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -4, transition: { duration: 0.25 } }
              }
            >
              <h3 className="text-lg font-semibold text-brand-blue">
                {card.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-brand-green/90">
                {card.tagline}
              </p>
              <ul className="mt-5 flex flex-1 flex-col gap-2.5 text-sm leading-relaxed text-brand-slate/80">
                {card.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold-soft/70"
                      aria-hidden
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          </FadeInWhenVisible>
        ))}
      </div>
    </SectionShell>
  );
}
