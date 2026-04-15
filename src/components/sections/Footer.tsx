import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { navLinks, siteName, siteTagline } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-brand-blue/12 bg-gradient-to-b from-brand-green-soft/20 via-page to-brand-blue-soft/22 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
            <div className="flex max-w-sm flex-col items-center gap-3 md:items-start">
              <BrandLogo showTitle />
              <p className="text-sm leading-relaxed text-brand-slate/75">
                {siteTagline}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue/70">
                Quick links
              </p>
              <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 md:justify-start">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-slate/80 transition hover:text-brand-blue"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="#vision"
                    className="text-sm text-brand-slate/80 transition hover:text-brand-blue"
                  >
                    Vision
                  </Link>
                </li>
                <li>
                  <Link
                    href="#founder"
                    className="text-sm text-brand-slate/80 transition hover:text-brand-blue"
                  >
                    Founder
                  </Link>
                </li>
                <li>
                  <Link
                    href="#markets"
                    className="text-sm text-brand-slate/80 transition hover:text-brand-blue"
                  >
                    Markets
                  </Link>
                </li>
                <li>
                  <Link
                    href="#sustainability"
                    className="text-sm text-brand-slate/80 transition hover:text-brand-blue"
                  >
                    Sustainability
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-10 text-center text-xs text-brand-slate/55">
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
        </FadeInWhenVisible>
      </div>
    </footer>
  );
}
