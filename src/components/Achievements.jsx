import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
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
    <section id="achievements" className="min-h-screen px-6 py-20 bg-bg text-text text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-accent mb-12">My Achievements</h2>
      <div className="max-w-3xl mx-auto">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          loop={true}
          spaceBetween={40}
          className="rounded-2xl overflow-hidden"
        >
          {achievements.map((item, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-[#0F1E35] rounded-2xl p-10 flex flex-col items-center text-center shadow-xl">
                {item.icon ? (
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-20 h-20 object-contain mb-6"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-20 h-20 mb-6 rounded-full flex items-center justify-center bg-accent/10 border border-accent/30"
                  >
                    <span className="text-3xl font-bold text-accent/80">
                      {item.title.charAt(0)}
                    </span>
                  </div>
                )}
                <h3 className="text-xl font-semibold text-accent mb-4">{item.title}</h3>
                <p className="text-sm md:text-base leading-relaxed">{item.description}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
