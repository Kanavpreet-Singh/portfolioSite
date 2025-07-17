import React from "react";
import ProjectCard from "./ProjectCard";
import drivewiseImg from "../assets/drivewise.jpeg";
import wanderlustimg from "../assets/wanderlust.png";
import storevisionimg from "../assets/storevisionimg.jpeg";
import brieflensimg from "../assets/brieflens.jpeg";
import egovimg from "../assets/egov.png";
import ssgame from "../assets/ssgame.png"
import wa from "../assets/weatherapp.png"
const projects = [
  {
    title: "DriveWise",
    description:
      "A car marketplace built with the MERN stack featuring real-time chat, ML price prediction, and secure user roles.",
    imageSrc: drivewiseImg,
    githubLink: "https://github.com/Kanavpreet-Singh/DriveWise",
    liveDemoLink: "https://drive-wise-seven.vercel.app/",
    showLiveDemo: true,
  },
  {
    title: "StoreVision",
    description:
      "A website made using NextJS to help business owners find best locations for opening their new stores.",
    imageSrc: storevisionimg,
    githubLink: "https://github.com/Kanavpreet-Singh/StoreVisionNew",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "Wanderlust",
    description:
      "A travel platform to list stays, post reviews, and manage user sessions with secure authentication.",
    imageSrc: wanderlustimg,
    githubLink: "https://github.com/Kanavpreet-Singh/Wanderlust",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "BriefLens",
    description:
      "An AI-powered news app that summarizes videos, detects fake news, and delivers real-time headlines with a clean, responsive UI.",
    imageSrc: brieflensimg,
    githubLink: "https://github.com/RishurajPandey/GroqHackathon",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "E-Governance",
    description:
      "A web app for raising and discussing local civic issues like road damage, drainage problems, and neighborhood concerns.",
    imageSrc: egovimg,
    githubLink: "https://github.com/Kanavpreet-Singh/E-Governance",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "Simon Says Game",
    description:
      "A memory-based Simon Says game built with interactive color patterns to test user focus and recall.",
    imageSrc: ssgame,
    githubLink: "https://github.com/Kanavpreet-Singh/simon-says-game",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "React Weather App",
    description:
      "A React-based weather app that shows current weather and forecasts using real-time data.",
    imageSrc: wa,
    githubLink: "https://github.com/Kanavpreet-Singh/Weather-App",
    liveDemoLink: "",
    showLiveDemo: false,
  },
];


export default function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 py-20 bg-bg text-text">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-accent mb-12 text-center">
          Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            imageSrc={project.imageSrc}
            githubLink={project.githubLink}
            liveDemoLink={project.liveDemoLink}
            showLiveDemo={project.showLiveDemo}
            />

          ))}
        </div>
      </div>
    </section>
  );
}
