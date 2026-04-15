import Image from "next/image";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { SectionShell } from "@/components/ui/SectionShell";

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      className="bg-gradient-to-b from-brand-blue-soft/45 via-page to-brand-green-soft/28"
      aria-labelledby="about-heading"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeInWhenVisible>
          <div className="relative overflow-hidden rounded-xl border border-brand-blue/12 bg-gradient-to-br from-brand-blue-soft/40 via-white/85 to-brand-green-soft/35 p-8 shadow-sm shadow-brand-blue/8">
            <div className="relative mx-auto aspect-[4/3] max-w-md">
              <Image
                src="/sunmark.jpeg"
                alt="Sunmark Global — sustainable packaging and paper trading"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 480px"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-center text-xs text-brand-slate/60">
              Global trade links with an environmental focus
            </p>
          </div>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.08}>
          <div>
            <h2
              id="about-heading"
              className="text-2xl font-semibold tracking-tight text-brand-blue sm:text-3xl"
            >
              About Sunmark Global
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-slate/85">
              Sunmark Global is a Chennai-based enterprise at the forefront of
              eco-friendly packaging, global paper sourcing, and industry
              consultancy. With deep-rooted expertise in the paper and converting
              industry, we deliver sustainable, scalable, and globally
              competitive solutions.
            </p>
            <ul className="mt-8 space-y-4 text-brand-slate/85">
              <li className="flex gap-3">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-green/70"
                  aria-hidden
                />
                <span>
                  <strong className="font-medium text-brand-blue">
                    Sustainable alternatives
                  </strong>{" "}
                  to single-use plastics—CPCB-aligned, biodegradable, and
                  compostable options.
                </span>
              </li>
              <li className="flex gap-3">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-gold-soft/80"
                  aria-hidden
                />
                <span>
                  <strong className="font-medium text-brand-blue">
                    Strong regional presence
                  </strong>{" "}
                  across India, Vietnam, and Southeast Asia for sourcing and
                  market expansion.
                </span>
              </li>
            </ul>
          </div>
        </FadeInWhenVisible>
      </div>
    </SectionShell>
  );
}
