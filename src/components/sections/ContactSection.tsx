"use client";

import { type FormEvent, useState } from "react";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { SectionShell } from "@/components/ui/SectionShell";
import { contact } from "@/config/site";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Website inquiry from ${name || "Sunmark visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <SectionShell
      id="contact"
      className="bg-gradient-to-b from-brand-gold-soft/16 via-brand-blue-soft/26 to-brand-green-soft/24"
      aria-labelledby="contact-heading"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeInWhenVisible>
          <div>
            <h2
              id="contact-heading"
              className="text-2xl font-semibold tracking-tight text-brand-blue sm:text-3xl"
            >
              Contact us
            </h2>
            <p className="mt-3 text-sm text-brand-slate/75">
              Reach out for packaging, trading, or consultancy conversations.
            </p>
            <address className="mt-8 not-italic">
              <dl className="space-y-4 text-sm text-brand-slate/85">
                <div>
                  <dt className="font-medium text-brand-blue">Location</dt>
                  <dd className="mt-1">{contact.location}</dd>
                </div>
                <div>
                  <dt className="font-medium text-brand-blue">Email</dt>
                  <dd className="mt-1">
                    <a
                      className="rounded underline-offset-2 hover:underline"
                      href={`mailto:${contact.email}`}
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-brand-blue">Phone</dt>
                  <dd className="mt-1">
                    <a
                      className="rounded underline-offset-2 hover:underline"
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    >
                      {contact.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </address>
          </div>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-brand-blue/12 bg-gradient-to-br from-brand-blue-soft/38 via-white/94 to-brand-green-soft/30 p-6 shadow-sm sm:p-8"
          >
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-brand-slate">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-xl border border-brand-blue/15 bg-white px-3 py-2.5 text-sm text-brand-slate outline-none ring-brand-blue/20 transition focus:ring-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-brand-slate">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-xl border border-brand-blue/15 bg-white px-3 py-2.5 text-sm text-brand-slate outline-none ring-brand-blue/20 transition focus:ring-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-brand-slate">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-1.5 w-full resize-y rounded-xl border border-brand-blue/15 bg-white px-3 py-2.5 text-sm text-brand-slate outline-none ring-brand-blue/20 transition focus:ring-2"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-brand-blue/90 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-brand-blue sm:w-auto sm:px-8"
            >
              Send message
            </button>
            {status === "sent" ? (
              <p className="mt-3 text-xs text-brand-slate/65" role="status">
                Your email client should open—if it does not, write to us directly
                at {contact.email}.
              </p>
            ) : null}
          </form>
        </FadeInWhenVisible>
      </div>
    </SectionShell>
  );
}
