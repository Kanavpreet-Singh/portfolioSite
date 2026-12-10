import React, { useEffect, useState } from "react";
import MagneticText from "./MagneticText";

const skills = [
  "Problem Solving",
  "Web Development",
  "System Design",
  "AI Agents",
  "DevOps",
  "Open Source",
];

const educationData = [
  {
    title: "B.Tech · Computer Science & Engineering",
    duration: "2023 — 2027",
    institute: "Punjab Engineering College, Chandigarh",
    board: "Undergraduate Program",
    grade: "CGPA 8.86",
    location:
      "https://www.google.com/maps/place/Punjab+Engineering+College/@30.7648923,76.7841944,17z/data=!3m1!4b1!4m6!3m5!1s0x390ff282845c404b:0xc0844bf7cbdcc6e9!8m2!3d30.7648923!4d76.7867693!16zL20vMDc5bDNq?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D",
  },
  {
    title: "CBSE · Class 12th",
    duration: "2021 — 2023",
    institute: "Sri Guru Gobind Singh Sr. Sec. School, Chandigarh",
    board: "Senior Secondary Education",
    grade: "95.6%",
  },
  {
    title: "CBSE · Class 10th",
    duration: "2010 — 2021",
    institute: "Manav Mangal Smart School, Mohali",
    board: "Secondary Education",
    grade: "96.8%",
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/Kanavpreet-Singh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kanavpreet-singh-khurana-b1544b316/" },
  { label: "LeetCode", href: "https://leetcode.com/u/Kanav_05/" },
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
  }, []);

  return (
    <section id="about" className="px-6 md:px-12 pt-28 md:pt-36 pb-20">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          {/* Left — the pitch */}
          <div className="reveal">
            <p className="font-mono text-sm text-accent tracking-wider flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for software engineering roles · Chandigarh, India
            </p>

            <p className="mt-6 text-lg sm:text-xl text-muted">
              Hey there
              <span className="inline-block ml-2 motion-safe:animate-bounce">👋</span> I&apos;m
            </p>

            <MagneticText
              as="h1"
              gradient
              text={"Kanavpreet Singh\nKhurana"}
              className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight text-flow bg-gradient-to-r from-text via-[#cffff4] to-accent bg-clip-text text-transparent"
            />

            <p className="mt-6 text-xl sm:text-2xl font-semibold text-text/95">
              I build{" "}
              <span
                className={`inline-block font-display text-accent drop-shadow-[0_0_14px_rgba(100,255,218,0.4)] transition-all duration-500 ease-out ${
                  skillVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"
                }`}
              >
                {skills[currentSkillIndex]}
              </span>
            </p>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted">
              An aspiring software engineer with expertise in full-stack web development and
              some experience building AI agents. Previously a Software Engineering Intern at
              Visa. I&apos;ve solved 1100+ problems across LeetCode and GeeksforGeeks, love
              open-source development, and enjoy collaborating with others in teams.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-sm font-semibold text-bg hover:shadow-[0_0_30px_rgba(100,255,218,0.4)] transition-shadow"
              >
                View projects
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-accent/60 px-6 py-3 font-mono text-sm font-semibold text-accent hover:bg-accent/10 transition-colors"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-muted hover:text-accent transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — terminal signature */}
          <div className="reveal hidden lg:block" style={{ transitionDelay: "120ms" }}>
            <div className="rounded-xl border border-accent/20 bg-[#0b1a33]/90 backdrop-blur-sm shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                <span className="h-3 w-3 rounded-full bg-[#ff5f56]/70" />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e]/70" />
                <span className="h-3 w-3 rounded-full bg-[#27c93f]/70" />
                <span className="ml-3 font-mono text-xs text-muted">kanav — whoami</span>
              </div>
              <div className="p-5 font-mono text-[13px] leading-relaxed">
                <p className="text-muted">
                  <span className="text-accent">kanav@portfolio</span>:<span className="text-sky-300">~</span>$ whoami
                </p>
                <pre className="mt-2 text-text/90 whitespace-pre-wrap">
{`{
  `}<span className="text-accent">name</span>{`:  "Kanavpreet Singh",
  `}<span className="text-accent">role</span>{`:  "Aspiring Software Engineer",
  `}<span className="text-accent">focus</span>{`: ["full-stack", "AI agents"],
  `}<span className="text-accent">likes</span>{`: ["open source", "teamwork"],
  `}<span className="text-accent">edu</span>{`:   "CSE @ PEC, '27"
}`}
                </pre>
                <p className="mt-3 text-muted">
                  <span className="text-accent">kanav@portfolio</span>:<span className="text-sky-300">~</span>$
                  <span className="ml-2 inline-block w-2.5 h-4 -mb-0.5 bg-accent motion-safe:animate-[caret-blink_1.1s_step-end_infinite]" />
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mt-24">
          <div className="reveal mb-10">
            <p className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-accent">
              <span className="opacity-50">//</span> 01 <span className="opacity-40">—</span> education
            </p>
            <MagneticText
              as="h2"
              text="Where I've studied"
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-text"
            />
            <div className="mt-5 h-px w-24 bg-gradient-to-r from-accent to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationData.map((item, i) => (
              <article
                key={`${item.title}-${item.duration}`}
                className="reveal group relative rounded-2xl border border-accent/15 bg-bg-soft/60 backdrop-blur-sm p-6 shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">{item.duration}</span>
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
                    {item.grade}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-text leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{item.institute}</p>
                <p className="mt-3 text-xs text-muted/80">{item.board}</p>
                {item.location && (
                  <a
                    href={item.location}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-accent hover:text-[#9efdea] transition-colors"
                  >
                    View location ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
