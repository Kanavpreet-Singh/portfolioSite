import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import pwoclogo from "../assets/pwoc.png"
import jeelogo from "../assets/jee.png"
import ffflogo from "../assets/fff.png"
import leetcodelogo from "../assets/leetcode.png"
const achievements = [
  {
    icon: pwoclogo,
    title: "Pec Winter of Code",
    description:
      "Secured 2nd position in PEC Winter of Code 2025 — a month long annual open-source coding event organized by PEC ACM CSS, where contributors collaborate on diverse open-source projects.",
  },
  {
    icon: leetcodelogo,
    title: "Top 15% @Leetcode",
    description:
      "After attending 15+ contests as of now, I was able to obtain highest rating of 1669 on Leetcode",
  },

  {
    icon: ffflogo,
    title: "Fastest Frontend First",
    description:
      "Special Mention in Fastest Frontend First, organized by PEC ACM CSS, among 40+ participants.",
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
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-20 h-20 object-contain mb-6"
                />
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
