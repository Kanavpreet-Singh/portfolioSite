import React, { useEffect, useState } from "react";

const skills = [
  "Problem Solving",
  "Web Development",
  "System Designing",
  "AI",
  "DevOps",
  "Content writing"
];

const educationData = [
  {
    title: "B.Tech in Computer Science and Engineering",
    duration: "2023 - 2027",
    institute: "Punjab Engineering College, Chandigarh",
    board: "Undergraduate Program",
    grade: "CGPA: 8.86",
    location:
      "https://www.google.com/maps/place/Punjab+Engineering+College/@30.7648923,76.7841944,17z/data=!3m1!4b1!4m6!3m5!1s0x390ff282845c404b:0xc0844bf7cbdcc6e9!8m2!3d30.7648923!4d76.7867693!16zL20vMDc5bDNq?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D",
  },
  {
    title: "CBSE, Class 12th",
    duration: "2021 - 2023",
    institute: "Sri Guru Gobind Singh Senior Secondary School, Chandigarh",
    board: "Senior Secondary Education",
    grade: "Grade: Scored 95.6%",
  },
  {
    title: "CBSE, Class 10th",
    duration: "2010 - 2021",
    institute: "Manav Mangal Smart School, Mohali",
    board: "Secondary Education",
    grade: "Grade: Scored 96.8%",
  },
];

export default function AboutMe() {
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [skillVisible, setSkillVisible] = useState(true);

  useEffect(() => {
    let swapTimer;

    const timer = setInterval(() => {
      setSkillVisible(false);

      swapTimer = setTimeout(() => {
        setCurrentSkillIndex((prev) => (prev + 1) % skills.length);
        setSkillVisible(true);
      }, 380);
    }, 2900);

    return () => {
      clearInterval(timer);
      clearTimeout(swapTimer);
    };
  }, [skills.length]);

  return (
    <section id="about" className="min-h-screen pt-16 md:pt-20 flex items-start justify-start px-6 md:px-12 bg-bg text-text">
      <div className="max-w-6xl w-full">
        <div className="w-full md:w-4/5 lg:w-2/3 text-left py-2 sm:py-4">
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-[rgba(248,248,255,0.95)] leading-tight">
            Hey there
            <span className="inline-block ml-2 motion-safe:animate-bounce">👋</span>
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight bg-gradient-to-r from-text via-[#cffff4] to-accent bg-clip-text text-transparent">
            I&apos;m Kanavpreet Singh Khurana
          </h1>

          <p className="mt-5 text-xl sm:text-2xl md:text-3xl font-semibold text-[rgba(248,248,255,0.92)]">
            <span className="mr-2">I love :</span>
            <span
              className={`inline-block text-[#6bffb7] drop-shadow-[0_0_12px_rgba(107,255,183,0.35)] transition-all duration-500 ease-out ${skillVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}
            >
              {skills[currentSkillIndex]}
            </span>
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-left text-2xl md:text-3xl font-bold text-accent mb-5">Education</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {educationData.map((item) => (
              <article
                key={`${item.title}-${item.duration}`}
                className="rounded-2xl border border-accent/25 bg-[rgba(255,255,255,0.03)] backdrop-blur-sm p-5 md:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-base md:text-lg font-semibold text-text">{item.title}</p>
                <p className="mt-2 text-sm md:text-base text-[rgba(248,248,255,0.82)]">{item.institute}</p>
                {item.location ? (
                  <a
                    href={item.location}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 text-sm text-accent underline underline-offset-4 hover:text-[#9efdea] transition-colors"
                  >
                    View Location
                  </a>
                ) : null}
                <p className="mt-3 text-sm md:text-base text-[rgba(248,248,255,0.82)]">{item.board}</p>
                <p className="mt-1 text-sm md:text-base text-[rgba(248,248,255,0.82)]">{item.duration}</p>
                <p className="mt-3 text-sm md:text-base font-semibold text-[#6bffb7]">{item.grade}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
