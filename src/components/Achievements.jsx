import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SectionHeading from "./SectionHeading";
import pwoclogo from "../assets/pwoc.png"
import jeelogo from "../assets/jee.png"
import sihlogo from "../assets/sih.png"
import leetcodelogo from "../assets/leetcode.png"
const achievements = [
  {
    icon: pwoclogo,
    title: "Pec Winter of Code",
    description:
      "Secured 2nd position out of 200+ participants in PEC Winter of Code 2025 — a month long annual open-source coding event organized by PEC ACM CSS, where contributors collaborate on diverse open-source projects.",
  },
  {
    icon: leetcodelogo,
    title: "Knight@Leetcode",
    description:
      "Ranked amongst the top 5% on LeetCode with a highest rating of 1886 (Knight Level). Solved 800+ problems on LeetCode and 1100+ across LeetCode and GeeksforGeeks.",
  },
  {
    icon: null,
    title: "Meta Hacker Cup 2025",
    description:
      "Qualified Round 1 of Meta Hacker Cup 2025, securing a rank of 4708 in the Human track.",
  },
  {
    icon: null,
    title: "Hacktoberfest 2025",
    description:
      "Contributor at Hacktoberfest 2025, ranked among the top 10,000 participants with 9 PRs merged.",
  },

  {
    icon: sihlogo,
    title: "National Finalist at SIH 2025",
    description:
      "Selected as a national finalist at Smart India Hackathon 2025, competing among the best innovative ideas and solutions from across India.",
  },
  {
    icon: jeelogo,
    title: "JEE Main and Advance",
    description:
      "Secured All India Rank 11,900 and qualified JEE Advanced 2023.Also secured All India Rank 7,497 with 99.36 percentile in JEE Mains 2023.",
  },
  
];

export default function Achievements() {
  return (
    <section id="achievements" className="px-6 md:px-12 py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading index="06" eyebrow="milestones" title="Achievements" />

        <div className="reveal max-w-3xl mx-auto achievements-swiper">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            loop={true}
            spaceBetween={40}
            className="rounded-2xl"
          >
            {achievements.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div className="relative rounded-2xl border border-accent/15 bg-bg-soft/70 backdrop-blur-sm p-10 pb-16 flex flex-col items-center text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                  <span className="absolute top-5 right-6 font-mono text-xs text-accent/40">
                    {String(idx + 1).padStart(2, "0")} / {String(achievements.length).padStart(2, "0")}
                  </span>
                  {item.icon ? (
                    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <img src={item.icon} alt="" className="h-full w-full object-contain" />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10"
                    >
                      <span className="font-display text-3xl font-bold text-accent/80">
                        {item.title.charAt(0)}
                      </span>
                    </div>
                  )}
                  <h3 className="mb-4 font-display text-2xl font-semibold text-accent">{item.title}</h3>
                  <p className="max-w-xl text-sm md:text-base leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
