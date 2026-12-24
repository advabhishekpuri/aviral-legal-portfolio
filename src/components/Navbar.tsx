"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Case Files", href: "#experience" },
  { label: "Advocacy", href: "#advocacy" },
  { label: "Research", href: "#research" },
  { label: "Competencies", href: "#competencies" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#0B0D11]/85 backdrop-blur-xl py-3.5"
          : "bg-gradient-to-b from-[#0B0D11]/85 via-[#0B0D11]/40 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-[#F3EEE5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
        >
          <span className="h-5 w-px bg-[#C5A46D] transition-all group-hover:h-6" aria-hidden="true" />
          <div className="flex flex-col">
            <span className="font-serif text-base font-semibold tracking-[0.16em] uppercase sm:text-lg">
              Aviral Srivastava
            </span>
            <span className="font-mono text-[9px] tracking-[0.26em] text-[#C5A46D]/85 uppercase">
              The Chambers
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium tracking-[0.16em] text-[#D8D3C8] uppercase transition-colors hover:text-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.cvDownloadPath}
            download={PROFILE.cvDownloadFilename}
            className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/60 bg-[#C5A46D]/10 px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[#F3EEE5] uppercase transition-all hover:bg-[#C5A46D] hover:text-[#0B0D11] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-md border border-white/15 bg-black/30 p-2 text-[#F3EEE5] transition-colors hover:border-[#C5A46D]/60 hover:text-[#C5A46D] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Subtle architectural scroll progress line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-white/5"
      >
        <div
          className="h-full bg-gradient-to-r from-[#8A6B3E] to-[#C5A46D] transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-white/10 bg-[#0B0D11]/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 px-6 py-5"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-2 py-2.5 text-sm font-medium tracking-[0.14em] text-[#E6E1D6] uppercase transition-colors hover:bg-white/5 hover:text-[#C5A46D]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.cvDownloadPath}
                download={PROFILE.cvDownloadFilename}
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A46D]/70 bg-[#C5A46D]/15 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F3EEE5] uppercase transition-colors hover:bg-[#C5A46D] hover:text-[#0B0D11]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
