import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { SectionShell } from "@/components/ui/SectionShell";
import { founder } from "@/config/site";

export function FounderSection() {
  return (
    <SectionShell
      id="founder"
      className="bg-gradient-to-b from-brand-gold-soft/18 via-page to-brand-blue-soft/28"
    >
      <FadeInWhenVisible>
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-blue sm:text-3xl">
          Founder – {founder.name}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-brand-slate/75">
          Decades of hands-on experience across the paper value chain
        </p>

        <div className="mx-auto mt-10 max-w-3xl">
          <article className="overflow-hidden rounded-xl border border-brand-blue/12 bg-gradient-to-br from-brand-blue-soft/32 via-white/95 to-brand-green-soft/38 shadow-sm">
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-stretch sm:p-8">
              <div
                className="flex h-28 w-28 shrink-0 items-center justify-center self-center rounded-xl bg-gradient-to-br from-brand-blue-soft/70 to-brand-blue-soft/35 text-2xl font-semibold text-brand-blue sm:self-start"
                aria-hidden
              >
                AA
              </div>
              <div className="flex-1 space-y-4 text-brand-slate/85">
                <p className="text-base leading-relaxed">
                  With decades of experience, {founder.name} brings deep domain
                  expertise across paper manufacturing and converting, global
                  sourcing and procurement, export–import trade, packaging
                  applications, and product development—supporting market
                  expansion across India and Southeast Asia.
                </p>
                <p className="text-base leading-relaxed">
                  His practical knowledge enables Sunmark Global to deliver
                  result-oriented, commercially viable solutions. He is
                  especially versed in sustainable packaging and water-based
                  barrier coatings—eco-friendly alternatives to petroleum-based
                  barriers with comparable performance and stronger environmental
                  integrity.
                </p>
                <p className="text-sm leading-relaxed text-brand-slate/75">
                  A seasoned professional aligned with sustainability and
                  regulatory compliance—supporting organizations that aim to lead
                  in the new era of responsible packaging.
                </p>
              </div>
            </div>
          </article>
        </div>
      </FadeInWhenVisible>
    </SectionShell>
  );
}
