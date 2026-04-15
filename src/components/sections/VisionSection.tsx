import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { SectionShell } from "@/components/ui/SectionShell";

export function VisionSection() {
  return (
    <SectionShell
      id="vision"
      className="bg-gradient-to-b from-brand-green-soft/22 via-brand-blue-soft/20 to-brand-gold-soft/22"
      tight
    >
      <FadeInWhenVisible>
        <figure className="mx-auto max-w-4xl rounded-xl border border-brand-blue/12 bg-gradient-to-br from-brand-blue-soft/40 via-white/88 to-brand-gold-soft/28 px-6 py-10 text-center shadow-sm sm:px-12 sm:py-12">
          <blockquote className="text-lg leading-relaxed text-brand-slate/90 sm:text-xl">
            <span className="font-serif text-brand-gold-soft/90">“</span>
            To be a globally trusted partner in sustainable packaging and paper
            solutions, with a strong footprint across India, Vietnam, and
            Southeast Asia
            <span className="font-serif text-brand-gold-soft/90">”</span>
          </blockquote>
          <figcaption className="mt-6 text-sm font-medium tracking-wide text-brand-blue/80">
            Our vision
          </figcaption>
        </figure>
      </FadeInWhenVisible>
    </SectionShell>
  );
}
