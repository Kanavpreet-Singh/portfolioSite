import React from "react";

export default function ProjectCard({
  title,
  description,
  imageSrc,
  githubLink,
  liveDemoLink,
  showLiveDemo,
  index = 0,
}) {
  return (
    <article
      className="reveal group flex flex-col overflow-hidden rounded-2xl border border-accent/15 bg-bg-soft/70 backdrop-blur-sm shadow-[0_12px_35px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_24px_55px_rgba(0,0,0,0.4)]"
      style={{ transitionDelay: `${(index % 3) * 70}ms` }}
    >
      <div className="relative h-48 overflow-hidden border-b border-accent/10 bg-[radial-gradient(circle_at_30%_25%,rgba(100,255,218,0.12),transparent_60%),radial-gradient(circle_at_75%_75%,rgba(56,189,248,0.10),transparent_55%)]">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={title}
            loading="lazy"
            className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.06]"
          />
        ) : (
          <div aria-hidden="true" className="flex h-full w-full items-center justify-center">
            <span className="font-display text-6xl font-bold text-accent/60 tracking-tight">
              {title.charAt(0)}
            </span>
          </div>
        )}
        {showLiveDemo && (
          <span className="absolute top-3 right-3 rounded-full border border-accent/40 bg-bg/80 px-2.5 py-1 font-mono text-[10px] font-medium text-accent backdrop-blur-sm">
            ● Live
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-accent/50">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-xl font-semibold text-text transition-colors group-hover:text-accent">
            {title}
          </h3>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{description}</p>

        <div className="mt-6 flex gap-3">
          {showLiveDemo && (
            <a
              href={liveDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 font-mono text-xs font-semibold text-bg transition-shadow hover:shadow-[0_0_22px_rgba(100,255,218,0.4)]"
            >
              Live demo ↗
            </a>
          )}
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-accent/50 px-4 py-2 font-mono text-xs font-semibold text-accent transition-colors hover:bg-accent/10"
          >
            Code
          </a>
        </div>
      </div>
    </article>
  );
}
