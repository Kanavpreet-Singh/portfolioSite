import React from "react";
import meImg from "../assets/me.jpg";

export default function AboutMe() {
  return (
    <section id="about" className="min-h-screen pt-20 flex items-center justify-center px-6 md:px-12 bg-bg text-text">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="md:max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-accent mb-5">
            About Me
          </h2>
          <p className="text-base md:text-lg leading-relaxed md:leading-loose">
            I’m <strong>Kanavpreet Singh Khurana</strong>, a Computer Science undergraduate at <strong>Punjab Engineering College, Chandigarh</strong> and a passionate <strong>full-stack developer</strong>. I thrive on learning and building solutions that combine creativity with efficiency. With a keen interest in technology, business, and innovation, I’m always exploring new tools, frameworks, and ideas to broaden my skill set. I believe in approaching challenges from multiple perspectives and continuously seek the most effective and scalable solutions. I'm enthusiastic about collaborating with others, sharing knowledge, and learning from the journeys and experiences of like-minded individuals.
          </p>
        </div>
        <div className="w-full flex justify-center">
          <img
            src={meImg}
            alt="Kanavpreet Singh"
            className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
