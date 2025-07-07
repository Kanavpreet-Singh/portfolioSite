import React from "react";

export default function ProjectCard({
  title,
  description,
  imageSrc,
  githubLink,
  liveDemoLink,
  showLiveDemo
}) {
  return (
    <div className="bg-[#0F1E35] rounded-xl shadow-lg overflow-hidden flex flex-col max-w-sm w-full transition hover:shadow-2xl">
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-48 object-contain"
      />
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-semibold text-accent mb-3">{title}</h3>
          <p className="text-sm md:text-base text-text leading-relaxed mb-6">
            {description}
          </p>
        </div>
        <div className="flex space-x-4 mt-auto">
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded border border-accent text-accent hover:bg-accent hover:text-bg transition"
          >
            GitHub
          </a>
          {showLiveDemo && (
            <a
              href={liveDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded border border-accent text-accent hover:bg-accent hover:text-bg transition"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
