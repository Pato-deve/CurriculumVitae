"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "Inicio", href: "#hero" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Stack", href: "#skills" },
  { label: "Perfil", href: "#perfil" },
  { label: "Contacto", href: "#contacto" },
];

const MENU_ID = "menu-movil";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => {
      if (mq.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        open
          ? "bg-[var(--bg-dark)] md:bg-black/30"
          : scrolled
            ? "bg-[var(--bg-secondary)]/95 md:backdrop-blur-md shadow-sm"
            : "bg-black/60 md:bg-black/30 md:backdrop-blur-sm"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        <Link
          href="/#hero"
          className={`font-serif text-xl tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            scrolled && !open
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

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls={MENU_ID}
          className={`md:hidden -mr-3 inline-flex items-center justify-center w-11 h-11 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            solid && !open
              ? "text-[var(--text-primary)] focus-visible:outline-[var(--accent)]"
              : "text-white focus-visible:outline-white"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      <nav
        id={MENU_ID}
        aria-label="Principal móvil"
        hidden={!open}
        className="md:hidden bg-[var(--bg-dark)] border-t border-white/15 px-6 py-3"
      >
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center min-h-11 text-sm font-medium tracking-wide text-white/88 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2 pb-1">
            <a
              href="/docs/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center min-h-11 px-5 text-xs font-semibold tracking-widest uppercase rounded-sm bg-white/15 text-white border border-white/30 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Ver CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
