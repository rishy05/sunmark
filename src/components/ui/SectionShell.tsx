import type { ReactNode } from "react";

type SectionShellProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Extra top padding below sticky nav */
  tight?: boolean;
  "aria-labelledby"?: string;
};

export function SectionShell({
  id,
  children,
  className = "",
  tight,
  "aria-labelledby": ariaLabelledBy,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`scroll-mt-24 ${tight ? "py-14 sm:py-16" : "py-16 sm:py-20"} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
