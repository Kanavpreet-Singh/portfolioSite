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
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-48 object-contain"
        />
      ) : (
        <div
          aria-hidden="true"
          className="w-full h-48 flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,rgba(100,255,218,0.16),transparent_60%),radial-gradient(circle_at_75%_70%,rgba(56,189,248,0.14),transparent_55%)] border-b border-accent/20"
        >
          <span className="text-5xl font-bold text-accent/70 tracking-tight">
            {title.charAt(0)}
          </span>
        </div>
      )}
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
