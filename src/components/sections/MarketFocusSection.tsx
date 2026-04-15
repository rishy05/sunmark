import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { SectionShell } from "@/components/ui/SectionShell";

/** Lightweight region visualization — abstract shapes, no external map API. */
function SoutheastAsiaMap() {
  return (
    <svg
      viewBox="0 0 400 280"
      className="h-auto w-full max-w-md text-brand-blue/25"
      aria-hidden
    >
      {/* Soft landmass shapes */}
      <ellipse cx="95" cy="140" rx="72" ry="100" fill="currentColor" />
      <path
        d="M200 40 L320 60 L360 140 L300 240 L200 220 Z"
        fill="currentColor"
        className="text-brand-green/20"
      />
      <path
        d="M260 100 L340 90 L380 160 L320 200 L240 180 Z"
        fill="currentColor"
        className="text-brand-blue/20"
      />
      {/* Connection arc */}
      <path
        d="M150 120 Q220 40 290 110"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="text-brand-gold-soft/50"
        strokeDasharray="6 8"
      />
      {/* Pins */}
      <circle cx="110" cy="130" r="6" className="fill-brand-blue/50" />
      <circle cx="280" cy="120" r="6" className="fill-brand-green/50" />
      <circle cx="310" cy="160" r="5" className="fill-brand-gold-soft/60" />
    </svg>
  );
}

export function MarketFocusSection() {
  return (
    <SectionShell
      id="markets"
      className="bg-gradient-to-b from-brand-green-soft/26 via-page to-brand-blue-soft/26"
      aria-labelledby="markets-heading"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeInWhenVisible>
          <div className="flex justify-center lg:justify-start">
            <div className="rounded-xl border border-brand-blue/12 bg-gradient-to-br from-brand-blue-soft/35 via-white/80 to-brand-green-soft/28 p-6 shadow-sm">
              <SoutheastAsiaMap />
            </div>
          </div>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.08}>
          <div>
            <h2
              id="markets-heading"
              className="text-2xl font-semibold tracking-tight text-brand-blue sm:text-3xl"
            >
              Market focus: Vietnam &amp; Southeast Asia
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-slate/85">
              Sunmark Global is positioned to serve rapidly growing packaging
              demand in Vietnam and the wider Southeast Asia region—bridging
              Indian mills and regional converters with quality, price, and
              reliability.
            </p>
            <ul className="mt-8 space-y-4">
              <li className="rounded-xl border border-brand-blue/12 bg-gradient-to-br from-brand-blue-soft/40 via-white/92 to-brand-blue-soft/15 px-4 py-3 text-sm text-brand-slate/85">
                <strong className="text-brand-blue">Growing demand</strong> —
                corrugated growth, duplex board, and white top liners; shift
                toward sustainable packaging.
              </li>
              <li className="rounded-xl border border-brand-green/14 bg-gradient-to-br from-brand-green-soft/38 via-white/92 to-brand-green-soft/18 px-4 py-3 text-sm text-brand-slate/85">
                <strong className="text-brand-blue">Sourcing from India</strong>{" "}
                — competitive pricing versus European imports; flexible GSM and
                specifications.
              </li>
              <li className="rounded-xl border border-brand-gold-soft/40 bg-gradient-to-br from-brand-gold-soft/32 via-white/93 to-brand-blue-soft/18 px-4 py-3 text-sm text-brand-slate/85">
                <strong className="text-brand-blue">Logistics expertise</strong>{" "}
                — export documentation and dependable supply rhythm.
              </li>
            </ul>
          </div>
        </FadeInWhenVisible>
      </div>
    </SectionShell>
  );
}
