import React from "react";
import SectionHeading from "./SectionHeading";

const experienceData = [
  {
    role: "Software Engineering Intern",
    company: "Visa Inc.",
    type: "Internship",
    duration: "May 2026 — Jul 2026",
    location: "Bangalore, India · On-site",
    current: false,
    points: [
      "Built an AI-powered database optimizer to monitor database health and detect performance bottlenecks.",
      "Developed LangGraph-based LLM workflows for SQL query optimization and intelligent diagnostics.",
      "Implemented transaction-safe query execution with rollback support using Python, LangGraph, and SQL.",
      "Reduced SQL query execution time by 45% and manual database profiling effort by 30%.",
    ],
    stack: ["Python", "LangGraph", "SQL", "LLMs"],
  },
  {
    role: "Research & Development Intern",
    company: "CSIR — Central Scientific Instruments Organisation (CSIR-CSIO)",
    type: "Internship",
    duration: "Jan 2026 — May 2026",
    location: "Chandigarh, India · On-site",
    current: false,
    points: [
      "Developed Next.js web applications including placement and counselling portals used across the organization.",
      "Deployed applications on Linux servers via Nginx, configuring reverse proxies and production environments.",
      "Optimized website performance, reducing page load time from 20s to 2s — a 10× improvement.",
    ],
    stack: ["Next.js", "Nginx", "Linux"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 md:px-12 py-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeading index="02" eyebrow="experience" title="Where I've worked" />

        <div className="relative border-l border-accent/20 pl-8 md:pl-12 space-y-8">
          {experienceData.map((item, i) => (
            <article
              key={`${item.company}-${item.duration}`}
              className="reveal group relative rounded-2xl border border-accent/15 bg-bg-soft/60 backdrop-blur-sm p-6 md:p-7 shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[calc(2rem+7px)] md:-left-[calc(3rem+7px)] top-8 flex h-3.5 w-3.5"
              >
                {item.current && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                )}
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-accent shadow-[0_0_14px_rgba(100,255,218,0.7)] ring-4 ring-bg" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-accent">{item.duration}</span>
                {item.current && (
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent">
                    Current
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-xl font-semibold text-text">{item.role}</h3>
              <p className="mt-1 text-base text-accent">
                {item.company}
                <span className="text-muted"> · {item.type}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{item.location}</p>

              <ul className="mt-4 space-y-2 text-sm md:text-base leading-relaxed text-text/85">
                {item.points.map((point) => (
                  <li key={point} className="relative pl-5">
                    <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-accent/70" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-accent/20 bg-accent/5 px-2.5 py-1 font-mono text-xs text-accent/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
