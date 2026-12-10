import React from "react";
import MagneticText from "./MagneticText";

// Editorial, monospace-indexed heading shared across sections.
// The `//` + index reads like a source-file marker — a nod to the subject.
export default function SectionHeading({ index, eyebrow, title, align = "left" }) {
  return (
    <div
      className={`reveal mb-12 ${
        align === "center" ? "text-center flex flex-col items-center" : ""
      }`}
    >
      <p className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-accent">
        <span className="opacity-50">//</span> {index}
        <span className="opacity-40"> — </span>
        {eyebrow}
      </p>
      <MagneticText
        as="h2"
        text={title}
        className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text"
      />
      <div
        className={`mt-5 h-px w-24 bg-gradient-to-r from-accent to-transparent ${
          align === "center" ? "" : ""
        }`}
      />
    </div>
  );
}
