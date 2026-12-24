"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, ChevronDown } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.85,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-center pt-28 pb-24 text-[#F3EEE5]"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            {...fadeUp(0.15)}
            className="mb-6 flex items-center gap-3.5"
          >
            <span className="h-px w-12 bg-[#C5A46D]" aria-hidden="true" />
            <p className="font-mono text-xs tracking-[0.3em] text-[#C5A46D] uppercase sm:text-sm">
              {PROFILE.name}
            </p>
          </motion.div>

          <motion.h1
            {...fadeUp(0.25)}
            className="font-serif text-4xl leading-[1.04] font-semibold tracking-tight text-[#F7F2E9] drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] sm:text-6xl lg:text-7xl"
          >
            {PROFILE.heroHeadline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.35)}
            className="mt-6 text-sm font-medium tracking-[0.22em] text-[#DECBA6] uppercase sm:text-base"
          >
            {PROFILE.heroSubtitle}
          </motion.p>

          <motion.p
            {...fadeUp(0.42)}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#CFCAC0] sm:text-base"
          >
            Third-year B.A. LL.B. (Sixth Semester) student at IIMT University,
            Meerut — cultivating disciplined legal research, trial chamber
            practice, and appellate advocacy.
          </motion.p>

          <motion.div
            {...fadeUp(0.5)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C5A46D] px-7 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#0B0D11] uppercase transition-all hover:bg-[#D9B982] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D11]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.cvDownloadPath}
              download={PROFILE.cvDownloadFilename}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F3EEE5]/25 bg-[#0B0D11]/55 px-7 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#F3EEE5] uppercase backdrop-blur-md transition-all hover:border-[#C5A46D] hover:bg-[#C5A46D]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
            >
              <Download className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 mx-auto flex max-w-6xl items-center justify-between px-6 lg:px-8">
        <span className="font-mono text-[10px] tracking-[0.22em] text-[#9A958B]/80 uppercase">
          The Chambers · Interactive 3D Architecture
        </span>
        <a
          href="#about"
          aria-label="Scroll to Professional Introduction"
          className="pointer-events-auto inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#C5A46D] uppercase transition-opacity hover:opacity-80"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
