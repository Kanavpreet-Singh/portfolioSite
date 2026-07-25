import React from "react";
import SectionHeading from "./SectionHeading";

const channels = [
  {
    label: "Email",
    value: "kanavpreetsingh2005@gmail.com",
    href: "mailto:kanavpreetsingh2005@gmail.com",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M3 8l9 6 9-6M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z" />
    ),
  },
  {
    label: "WhatsApp",
    value: "+91 86992 01868",
    href: "https://wa.me/918699201868",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M12 21a9 9 0 10-8.06-4.98L3 21l4.98-.94A8.96 8.96 0 0012 21z" />
    ),
  },
  {
    label: "LinkedIn",
    value: "in/kanavpreet-singh-khurana",
    href: "https://www.linkedin.com/in/kanavpreet-singh-khurana-b1544b316/",
    icon: (
      <>
        <rect x={3} y={3} width={18} height={18} rx={2} strokeWidth={1.7} />
        <path strokeLinecap="round" strokeWidth={1.7} d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4M11 17v-7" />
      </>
    ),
  },
];

const inputClasses =
  "w-full rounded-lg border border-white/10 bg-bg/60 px-4 py-3 text-text placeholder:text-muted/70 outline-none transition-all focus:border-accent/60 focus:ring-2 focus:ring-accent/25";

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-12 py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading index="07" eyebrow="contact" title="Let's build something" />

        <p className="reveal -mt-4 mb-10 max-w-xl text-muted">
          Got a role, a project, or just want to talk shop? My inbox is open — I&apos;ll
          usually get back to you within a day.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <form
            action="mailto:kanavpreetsingh2005@gmail.com"
            method="POST"
            encType="text/plain"
            className="reveal rounded-2xl border border-accent/15 bg-bg-soft/60 backdrop-blur-sm p-6 md:p-7 shadow-[0_12px_35px_rgba(0,0,0,0.25)] space-y-4"
          >
            <div>
              <label htmlFor="name" className="font-mono text-xs text-accent">
                name
              </label>
              <input id="name" type="text" name="name" placeholder="Your name" required className={`mt-1.5 ${inputClasses}`} />
            </div>
            <div>
              <label htmlFor="email" className="font-mono text-xs text-accent">
                email
              </label>
              <input id="email" type="email" name="email" placeholder="you@example.com" required className={`mt-1.5 ${inputClasses}`} />
            </div>
            <div>
              <label htmlFor="message" className="font-mono text-xs text-accent">
                message
              </label>
              <textarea id="message" name="message" rows="5" placeholder="What's on your mind?" required className={`mt-1.5 ${inputClasses} resize-none`} />
            </div>
            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 font-mono text-sm font-semibold text-bg transition-shadow hover:shadow-[0_0_28px_rgba(100,255,218,0.4)]"
            >
              Send message
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </form>

          <div className="reveal space-y-4" style={{ transitionDelay: "100ms" }}>
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-accent/15 bg-bg-soft/60 backdrop-blur-sm p-5 shadow-[0_12px_35px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {c.icon}
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-accent">{c.label}</span>
                  <span className="block truncate text-sm text-text/90 group-hover:text-accent transition-colors">
                    {c.value}
                  </span>
                </span>
                <span className="ml-auto text-accent/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
