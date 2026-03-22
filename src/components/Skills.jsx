import React from "react";

export default function Skills() {
  const skills = [
    {
      category: "Languages",
      items: ["C", "C++", "Python", "JavaScript","TypeScript"],
    },
    {
      category: "Computer Fundamentals",
      items: [
        "Data Structures",
        "Algorithms",
        "OOPS",
        "Operating Systems",
        "Computer Networks",
        "DBMS",
      ],
    },
    {
      category: "Development",
      items: [
        "HTML",
        "CSS",
        "NodeJS",
        "ExpressJS",
        "MongoDB",
        "ReactJS",
        "TailwindCSS",
        "NextJS",
        
        "PostgreSQL",
        "Prisma ORM",

      ],
    },
    {
      category: "AI Frameworks",
      items: [
        "LangChain",
        "LangGraph",
        "LangSmith",
        "MCP",
        "RAG",
        "Vector Databases",
      ],
    },
    {
      category: "Tools",
      items: ["VSCode", "Git", "GitHub", "Jupyter Notebook", "Postman"],
    },
    {
      category: "DevOps",
      items: [
        "SSH",
        "Docker",
        "AWS EC2",
        "GCP",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen py-20 px-6 md:px-12 bg-bg text-text"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-accent mb-12 text-center">
          My Skills
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#0F1E35] rounded-xl p-6 shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold text-accent mb-4">
                {skill.category}
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-sm md:text-base">
                {skill.items.map((item, i) => (
                  <li key={i} className="text-text">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
