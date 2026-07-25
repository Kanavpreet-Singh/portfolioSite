import React from "react";

const links = [
  { label: "GitHub", href: "https://github.com/Kanavpreet-Singh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kanavpreet-singh-khurana-b1544b316/" },
  { label: "LeetCode", href: "https://leetcode.com/u/Kanav_05/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-accent/10 px-6 md:px-12 py-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted text-center sm:text-left">
          <span className="text-accent">$</span> designed &amp; built by Kanavpreet Singh
          Khurana · {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-6 font-mono text-xs">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-muted hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
