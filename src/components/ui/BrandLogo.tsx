import Image from "next/image";
import Link from "next/link";
import { siteName } from "@/config/site";

type BrandLogoProps = {
  className?: string;
  /** Larger variant for navbar */
  size?: "sm" | "md";
  /** Show readable brand name next to the mark (e.g. footer). */
  showTitle?: boolean;
};

/** Optimized logo from public asset; shared by navbar and footer. */
export function BrandLogo({
  className = "",
  size = "md",
  showTitle = false,
}: BrandLogoProps) {
  const h = size === "sm" ? 40 : 48;
  const w = size === "sm" ? 120 : 144;

  return (
    <Link
      href="#home"
      className={`flex items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue/40 ${className}`}
      aria-label={showTitle ? undefined : `${siteName} — home`}
    >
      <Image
        src="/sunmark.jpeg"
        alt={showTitle ? "" : `${siteName} logo`}
        width={w}
        height={h}
        className="h-10 w-auto object-contain sm:h-12"
        priority={!showTitle}
        sizes="(max-width: 640px) 120px, 144px"
        loading={showTitle ? "lazy" : undefined}
        aria-hidden={showTitle}
      />
      {showTitle ? (
        <span className="text-left text-base font-semibold tracking-tight text-brand-blue">
          {siteName}
        </span>
      ) : (
        <span className="sr-only">{siteName}</span>
      )}
    </Link>
  );
}
