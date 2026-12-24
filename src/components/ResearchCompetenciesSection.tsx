"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Mic, Award, ChevronDown } from "lucide-react";
import { RESEARCH_ITEMS, COMPETENCIES, CERTIFICATIONS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const ROMAN_NUMERALS = ["I", "II", "III"];

export function ResearchCompetenciesSection() {
  const [expandedFolioId, setExpandedFolioId] = useState<string | null>(
    RESEARCH_ITEMS[0].id
  );

  return (
    <div className="relative z-10 text-[#F3EEE5]">
      {/* Section 5: Digital Research Archive */}
      <section
        id="research"
        className="border-y border-white/10 bg-[#0c0e13]/82 py-24 backdrop-blur-md sm:py-32"
        aria-labelledby="research-heading"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.24em] text-[#C5A46D] uppercase">
                05 / Digital Research Archive
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                id="research-heading"
                className="font-serif text-3xl font-semibold tracking-tight text-[#F7F2E9] sm:text-4xl lg:text-5xl"
              >
                Arguments backed by{" "}
                <span className="italic text-[#C5A46D]">research.</span>
              </h2>
              <p className="max-w-md text-sm text-[#B8B2A7]">
                Select any archival folio to inspect its citation record,
                conference forum, and thematic areas.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {RESEARCH_ITEMS.map((item, idx) => {
              const isOpen = expandedFolioId === item.id;
              return (
                <Reveal key={item.id} delay={0.06 * idx}>
                  <article className="transition-colors hover:bg-white/[0.02]">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedFolioId(isOpen ? null : item.id)
                      }
                      aria-expanded={isOpen}
                      className="grid w-full gap-6 py-8 text-left sm:px-5 lg:grid-cols-12 lg:items-center"
                    >
                      <div className="lg:col-span-3">
                        <div className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-[#C5A46D] uppercase">
                          {item.type === "Independent Research Paper" ? (
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>Folio {ROMAN_NUMERALS[idx] ?? idx + 1}</span>
                        </div>
                        <p className="mt-1.5 text-xs font-medium text-[#D8D3C8]">
                          {item.type}
                        </p>
                      </div>

                      <div className="lg:col-span-7">
                        <h3 className="font-serif text-xl leading-snug font-semibold text-[#F7F2E9] sm:text-2xl">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-3 lg:col-span-2 lg:justify-end">
                        <span className="font-mono text-xs text-[#C5A46D]">
                          {item.year}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#C5A46D] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mx-0 mb-8 rounded-xl border border-[#C5A46D]/25 bg-[#12151c]/90 p-6 sm:mx-5">
                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                              <div>
                                <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A958B] uppercase">
                                  Forum / Classification
                                </p>
                                <p className="mt-1 text-sm font-medium text-[#E6E1D6]">
                                  {item.venue}
                                </p>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {item.focusAreas.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-[#C5A46D]/30 bg-[#C5A46D]/10 px-3 py-1 font-mono text-[11px] text-[#DECBA6]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Core Legal Competencies (Editorial Ledger) */}
      <section
        id="competencies"
        className="py-24 sm:py-32"
        aria-labelledby="competencies-heading"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.24em] text-[#C5A46D] uppercase">
                06 / Core Legal Competencies
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              id="competencies-heading"
              className="mt-8 font-serif text-3xl font-semibold tracking-tight text-[#F7F2E9] sm:text-4xl lg:text-5xl"
            >
              Competencies &amp; Technical Proficiencies
            </h2>
          </Reveal>

          <div className="mt-12 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0d0f14]/82 backdrop-blur-md">
            {COMPETENCIES.map((group, idx) => (
              <Reveal key={group.code} delay={0.05 * idx}>
                <div className="grid gap-6 p-7 sm:p-8 lg:grid-cols-12 lg:items-baseline">
                  <div className="flex items-baseline gap-4 lg:col-span-4">
                    <span className="font-mono text-xs text-[#C5A46D]">
                      {group.code}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#F7F2E9]">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-2.5 lg:col-span-8">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 text-sm text-[#DCD7CD]"
                      >
                        <span
                          className="h-1 w-1 rounded-full bg-[#C5A46D]"
                          aria-hidden="true"
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Certifications */}
      <section
        id="certifications"
        className="border-t border-white/10 bg-[#0c0e13]/82 py-20 backdrop-blur-md sm:py-24"
        aria-labelledby="certifications-heading"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.24em] text-[#C5A46D] uppercase">
                07 / Certifications
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              id="certifications-heading"
              className="mt-8 font-serif text-3xl font-semibold tracking-tight text-[#F7F2E9] sm:text-4xl"
            >
              Verified Credentials &amp; Courses
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert} delay={0.06 * idx}>
                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#12151c]/85 px-6 py-5 transition-colors hover:border-[#C5A46D]/45">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A46D]/35 bg-[#C5A46D]/10 text-[#C5A46D]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-medium text-[#F3EEE5] sm:text-base">
                    {cert}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
