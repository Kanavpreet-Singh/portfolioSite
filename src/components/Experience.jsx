import React from "react";

const experienceData = [
  {
    role: "Software Engineering Intern",
    company: "VISA Inc.",
    type: "Internship",
    duration: "May 2026 - Present",
    location: "Bangalore, India · On-site",
    points: [
      "Built an AI-powered database optimizer to monitor database health and detect performance bottlenecks.",
      "Developed LangGraph-based LLM workflows for SQL query optimization and intelligent diagnostics.",
      "Implemented transaction-safe query execution with rollback support using Python, LangGraph, and SQL.",
      "Reduced SQL query execution time by 45% and manual database profiling effort by 30%.",
    ],
  },
  {
    role: "Research & Development Intern",
    company: "CSIR - Central Scientific Instruments Organisation (CSIR-CSIO)",
    type: "Internship",
    duration: "Jan 2026 - May 2026",
    location: "Chandigarh, India · On-site",
    points: [
      "Developed Next.js web applications including placement and counselling portals used across the organization.",
      "Deployed applications on Linux servers via Nginx, configuring reverse proxies and production environments.",
      "Optimized website performance, reducing page load time from 20s to 2s — a 10× improvement.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen px-6 py-20 bg-bg text-text">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-accent mb-12 text-center">
          Experience
        </h2>

        <div className="relative border-l border-accent/25 pl-6 md:pl-10 space-y-8">
          {experienceData.map((item) => (
            <article
              key={`${item.company}-${item.duration}`}
              className="relative rounded-2xl border border-accent/25 bg-[rgba(255,255,255,0.03)] backdrop-blur-sm p-5 md:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[calc(1.5rem+5px)] md:-left-[calc(2.5rem+5px)] top-7 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(100,255,218,0.6)]"
              />

              <p className="text-lg md:text-xl font-semibold text-text">{item.role}</p>
              <p className="mt-1 text-base md:text-lg text-accent">
                {item.company}
                <span className="text-[rgba(248,248,255,0.6)]"> · {item.type}</span>
              </p>
              <p className="mt-2 text-sm md:text-base text-[rgba(248,248,255,0.82)]">{item.duration}</p>
              <p className="mt-1 text-sm md:text-base text-[rgba(248,248,255,0.82)]">{item.location}</p>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-sm md:text-base leading-relaxed text-[rgba(248,248,255,0.9)]">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


