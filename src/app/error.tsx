"use client";

import { useEffect } from "react";
import { contact } from "@/config/site";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-app-wash px-4">
      <div className="max-w-md rounded-xl border border-brand-blue/15 bg-white/90 p-8 text-center shadow-soft">
        <h1 className="text-lg font-semibold text-brand-blue">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-brand-slate/80">
          Please try again. If the problem continues, email us at{" "}
          <a
            className="text-brand-blue underline-offset-2 hover:underline"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-xl bg-brand-blue/90 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-blue"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
