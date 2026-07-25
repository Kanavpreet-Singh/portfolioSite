import React from "react";
import SectionHeading from "./SectionHeading";

const skills = [
  { category: "Languages", items: ["C", "C++", "Python", "JavaScript", "TypeScript"] },
  {
    category: "CS Fundamentals",
    items: ["Data Structures", "Algorithms", "OOP", "Operating Systems", "Computer Networks", "DBMS"],
  },
  {
    category: "Development",
    items: ["HTML", "CSS", "Node.js", "Express", "MongoDB", "React", "Next.js", "TailwindCSS", "PostgreSQL", "Prisma"],
  },
  {
    category: "AI Frameworks",
    items: ["LangChain", "LangGraph", "LangSmith", "MCP", "RAG", "Vector DBs"],
  },
  { category: "Tools", items: ["VS Code", "Git", "GitHub", "Jupyter", "Postman"] },
  { category: "DevOps", items: ["SSH", "Docker", "AWS EC2", "GCP"] },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 md:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="03" eyebrow="skills" title="What I work with" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.category}
              className="reveal group rounded-2xl border border-accent/15 bg-bg-soft/60 backdrop-blur-sm p-6 shadow-[0_12px_35px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
              style={{ transitionDelay: `${(index % 3) * 70}ms` }}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-semibold text-accent">{skill.category}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-text/85 transition-colors group-hover:border-accent/25 hover:!border-accent/60 hover:!text-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
