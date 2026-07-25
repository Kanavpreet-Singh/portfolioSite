import React, { useEffect, useState } from "react";

const navItems = [
  { name: "About", href: "#about", id: "about" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const RESUME =
  "https://drive.google.com/file/d/1KQ6ztkf201xMdKNYKzTnK-GAsZZ22GB_/view?usp=drive_link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section is in view to highlight the matching nav link.
  useEffect(() => {
    const sections = navItems
      .map((i) => document.getElementById(i.id))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/80 backdrop-blur-md border-b border-accent/15 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a
          href="#about"
          onClick={closeMenu}
          className="font-mono text-sm font-medium text-text hover:text-accent transition-colors"
          aria-label="Back to top"
        >
          <span className="text-accent">~/</span>kanav
          <span className="text-accent">.dev</span>
        </a>

        <ul className="hidden md:flex items-center space-x-8 font-mono text-sm">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={closeMenu}
                data-active={active === item.id}
                className="link-underline text-muted hover:text-text data-[active=true]:text-accent transition-colors"
              >
                {item.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href={RESUME}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-accent/70 px-4 py-1.5 text-accent hover:bg-accent/10 hover:shadow-[0_0_20px_rgba(100,255,218,0.25)] transition-all"
            >
              Resume
            </a>
          </li>
        </ul>

        <button
          onClick={() => setMenuOpen((p) => !p)}
          className="md:hidden text-accent"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-bg/95 backdrop-blur-md border-t border-accent/10 px-6 pb-6 pt-2">
          <ul className="flex flex-col space-y-4 font-mono text-sm">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  data-active={active === item.id}
                  className="block text-muted hover:text-accent data-[active=true]:text-accent transition-colors"
                >
                  <span className="text-accent/50 mr-2">→</span>
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href={RESUME}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-block rounded-md border border-accent/70 px-4 py-2 text-accent hover:bg-accent/10 transition-colors"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
