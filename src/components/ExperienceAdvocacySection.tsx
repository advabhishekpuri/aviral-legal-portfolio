"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderOpen,
  MapPin,
  Calendar,
  Trophy,
  Scale,
  Briefcase,
  ChevronRight,
  ChevronLeft,
  X,
} from "lucide-react";
import { INTERNSHIPS, MOOT_HONOR, type InternshipItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";

type FilterCategory = "All" | InternshipItem["category"];
const FILTERS: FilterCategory[] = ["All", "Trial Chamber", "Law Firm", "Legal Research"];

export function ExperienceAdvocacySection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [selectedId, setSelectedId] = useState<string | null>(INTERNSHIPS[0].id);

  const filteredInternships =
    activeFilter === "All"
      ? INTERNSHIPS
      : INTERNSHIPS.filter((item) => item.category === activeFilter);

  const activeIndex = selectedId
    ? filteredInternships.findIndex((item) => item.id === selectedId)
    : -1;
  const activeCase = activeIndex >= 0 ? filteredInternships[activeIndex] : null;

  const handleFilterChange = (filter: FilterCategory) => {
    setActiveFilter(filter);
    const nextList =
      filter === "All"
        ? INTERNSHIPS
        : INTERNSHIPS.filter((item) => item.category === filter);
    if (selectedId && !nextList.some((i) => i.id === selectedId)) {
      setSelectedId(nextList[0]?.id ?? null);
    }
  };

  const handleStepCase = (direction: -1 | 1) => {
    if (filteredInternships.length === 0) return;
    if (activeIndex < 0) {
      setSelectedId(filteredInternships[0].id);
      return;
    }
    const nextIdx =
      (activeIndex + direction + filteredInternships.length) %
      filteredInternships.length;
    setSelectedId(filteredInternships[nextIdx].id);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedId !== null) {
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  return (
    <div className="relative z-10 text-[#F3EEE5]">
      {/* Section 3: Five Legal Internships as Interactive Case Files */}
      <section
        id="experience"
        className="border-y border-white/10 bg-[#0c0e13]/82 py-24 backdrop-blur-md sm:py-32"
        aria-labelledby="experience-heading"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.24em] text-[#C5A46D] uppercase">
                03 / Archival Case Files · Legal Internships
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal delay={0.08}>
              <div>
                <h2
                  id="experience-heading"
                  className="font-serif text-3xl font-semibold tracking-tight text-[#F7F2E9] sm:text-4xl lg:text-5xl"
                >
                  Where theory meets{" "}
                  <span className="italic text-[#C5A46D]">practice.</span>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B8B2A7] sm:text-base">
                  Select any archival case file to open its dossier, inspect
                  responsibilities, switch between records, or close the panel.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div
                role="tablist"
                aria-label="Filter case files by practice setting"
                className="flex flex-wrap gap-2"
              >
                {FILTERS.map((filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleFilterChange(filter)}
                      className={`rounded-full px-4 py-1.5 font-mono text-xs tracking-wider uppercase transition-all ${
                        isActive
                          ? "bg-[#C5A46D] font-semibold text-[#0B0D11]"
                          : "border border-white/15 bg-white/[0.03] text-[#C9C4BA] hover:border-[#C5A46D]/50 hover:text-[#F3EEE5]"
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Interactive Case-File Dossier */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Left: Archival Folder Tabs */}
            <div
              className={`space-y-3 ${
                activeCase ? "lg:col-span-5" : "lg:col-span-12"
              }`}
              role="list"
            >
              {filteredInternships.map((item) => {
                const isSelected = activeCase?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSelectedId(isSelected ? null : item.id)
                    }
                    aria-expanded={isSelected}
                    className={`group relative flex w-full items-center justify-between gap-4 rounded-xl border p-5 text-left transition-all ${
                      isSelected
                        ? "border-[#C5A46D]/70 bg-[#171a21] shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
                        : "border-white/10 bg-[#111318]/75 hover:border-white/25 hover:bg-[#15181f]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <FolderOpen
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected ? "text-[#C5A46D]" : "text-[#8C877D]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#C5A46D] uppercase">
                          Case File {item.index} · {item.date}
                        </span>
                      </div>
                      <h3 className="mt-2 truncate font-serif text-lg font-semibold text-[#F7F2E9] sm:text-xl">
                        {item.organization}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#A39E93]">
                        {item.category} · {item.location}
                      </p>
                    </div>

                    <span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#C5A46D] uppercase">
                      <span className="hidden sm:inline">
                        {isSelected ? "Open" : "Inspect"}
                      </span>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isSelected
                            ? "rotate-90 text-[#C5A46D] lg:rotate-0"
                            : "text-[#6F6A61] group-hover:translate-x-0.5"
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Open Dossier Sheet */}
            {activeCase && (
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeCase.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    aria-label={`Case File ${activeCase.index}: ${activeCase.organization}`}
                    className="flex h-full flex-col justify-between rounded-2xl border border-[#C5A46D]/35 bg-gradient-to-br from-[#161920]/95 to-[#101217]/95 p-7 shadow-2xl sm:p-10"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                        <span className="font-mono text-xs tracking-[0.2em] text-[#C5A46D] uppercase">
                          Archival Dossier · {activeCase.index}
                        </span>
                        <div className="flex items-center gap-2.5">
                          <span className="rounded-full border border-[#C5A46D]/35 bg-[#C5A46D]/10 px-3.5 py-1 font-mono text-[11px] text-[#DECBA6]">
                            {activeCase.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedId(null)}
                            aria-label="Close case file dossier"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#D8D3C8] transition-colors hover:border-[#C5A46D]/60 hover:text-[#C5A46D]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Close</span>
                          </button>
                        </div>
                      </div>

                      <h3 className="mt-6 font-serif text-2xl leading-snug font-semibold text-[#F7F2E9] sm:text-3xl">
                        {activeCase.organization}
                      </h3>

                      <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[#C5A46D]">
                        <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {activeCase.role} — {activeCase.mentorOrFocus}
                        </span>
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[#A39E93]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#C5A46D]/80" aria-hidden="true" />
                          {activeCase.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#C5A46D]/80" aria-hidden="true" />
                          {activeCase.location}
                        </span>
                      </div>

                      <div className="mt-8 border-t border-white/10 pt-6">
                        <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A958B] uppercase">
                          Recorded Responsibilities
                        </p>
                        <ul className="mt-4 space-y-3.5">
                          {activeCase.responsibilities.map((resp, rIdx) => (
                            <li
                              key={rIdx}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#E2DDD3] sm:text-[15px]"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A46D]"
                                aria-hidden="true"
                              />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Switch between files */}
                    {filteredInternships.length > 1 && (
                      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                        <button
                          type="button"
                          onClick={() => handleStepCase(-1)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#D8D3C8] uppercase transition-colors hover:text-[#C5A46D]"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                          <span>Previous File</span>
                        </button>
                        <span className="font-mono text-[11px] text-[#8C877D]">
                          {activeIndex + 1} / {filteredInternships.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleStepCase(1)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#D8D3C8] uppercase transition-colors hover:text-[#C5A46D]"
                        >
                          <span>Next File</span>
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </motion.article>
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 4: Moot Court Achievement & Advocacy */}
      <section
        id="advocacy"
        className="py-24 sm:py-32"
        aria-labelledby="advocacy-heading"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.24em] text-[#C5A46D] uppercase">
                04 / Courtroom Advocacy · Moot Court Honors
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#C5A46D]/40 bg-[#0d0f14]/86 p-8 backdrop-blur-md sm:p-12">
              <div aria-hidden="true" className="absolute top-0 left-0 h-16 w-px bg-[#C5A46D]" />
              <div aria-hidden="true" className="absolute top-0 left-0 h-px w-16 bg-[#C5A46D]" />
              <div aria-hidden="true" className="absolute right-0 bottom-0 h-16 w-px bg-[#C5A46D]" />
              <div aria-hidden="true" className="absolute right-0 bottom-0 h-px w-16 bg-[#C5A46D]" />

              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/45 bg-[#C5A46D]/10 px-4 py-1.5 font-mono text-xs text-[#DECBA6]">
                    <Trophy className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                    <span>
                      {MOOT_HONOR.period} · {MOOT_HONOR.location}
                    </span>
                  </div>

                  <h2
                    id="advocacy-heading"
                    className="mt-6 font-serif text-3xl leading-snug font-semibold text-[#F7F2E9] sm:text-4xl lg:text-5xl"
                  >
                    {MOOT_HONOR.title}
                  </h2>

                  <p className="mt-3 text-base font-medium text-[#C5A46D]">
                    {MOOT_HONOR.institution} — {MOOT_HONOR.recognition}
                  </p>

                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#D6D1C7] sm:text-base">
                    {MOOT_HONOR.description}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <div className="rounded-xl border border-white/10 bg-[#090b0f]/80 p-6">
                    <div className="flex items-center gap-2.5 text-[#C5A46D]">
                      <Scale className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono text-[11px] tracking-[0.18em] uppercase">
                        Advocacy Record
                      </span>
                    </div>
                    <ul className="mt-5 space-y-3 text-sm text-[#DCD7CD]">
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" aria-hidden="true" />
                        <span>Applicant &amp; Respondent Memorials</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" aria-hidden="true" />
                        <span>Constitutional &amp; Statutory Frameworks</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" aria-hidden="true" />
                        <span>Team Lead Researcher</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
