"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Inicio", href: "#hero" },
  { label: "Stack", href: "#skills" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Perfil", href: "#perfil" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-secondary)]/95 md:backdrop-blur-md shadow-sm"
          : "bg-black/60 md:bg-black/30 md:backdrop-blur-sm"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        <Link
          href="/#hero"
          className={`font-serif text-xl tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            scrolled
              ? "text-[var(--text-primary)] focus-visible:outline-[var(--accent)]"
              : "text-white focus-visible:outline-white"
          }`}
          style={{ fontStyle: "italic" }}
        >
          CV
        </Link>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`link-underline text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                scrolled
                  ? "text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-[var(--accent)]"
                  : "text-white/80 hover:text-white focus-visible:outline-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/docs/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:inline-flex items-center px-5 py-2 text-xs font-semibold tracking-widest uppercase rounded-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            scrolled
              ? "bg-[var(--bg-dark)] text-[var(--text-inverse)] hover:bg-[var(--accent)] focus-visible:outline-[var(--accent)]"
              : "bg-white/15 text-white border border-white/30 hover:bg-white/25 focus-visible:outline-white"
          }`}
        >
          Ver CV
        </a>
      </div>
    </header>
  );
}
