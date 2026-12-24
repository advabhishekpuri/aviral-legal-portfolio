"use client";

import { GraduationCap, MapPin, BookOpen } from "lucide-react";
import { PROFILE, EDUCATION } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const HIGHLIGHTS = [
  { label: "Academic Standing", value: "3rd Year · Sem VI", sub: "B.A. LL.B. Integrated" },
  { label: "Practice Exposure", value: "05 Internships", sub: "Chambers, Firm & Research" },
  { label: "Moot Advocacy", value: "Winner & Lead", sub: "2nd Intra Moot Court" },
  { label: "Research Credential", value: "Manupatra Certified", sub: "Online Legal Research" },
];

export function AboutEducationSection() {
  return (
    <div className="relative z-10 text-[#F3EEE5]">
      {/* Section 1: Professional Introduction */}
      <section
        id="about"
        className="border-y border-white/10 bg-[#0c0e13]/78 py-24 backdrop-blur-md sm:py-32"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.24em] text-[#C5A46D] uppercase">
                01 / The Counsel in Training
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <h2
                  id="about-heading"
                  className="font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-[#F7F2E9] sm:text-4xl lg:text-5xl"
                >
                  A foundation in law.{" "}
                  <span className="italic text-[#C5A46D]">
                    A commitment to advocacy.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-7 flex items-start gap-2.5 text-sm text-[#B8B2A7]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.locations}</span>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.12}>
                <p className="text-base leading-[1.85] text-[#DDD8CE] sm:text-lg">
                  {PROFILE.summary}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-12 grid grid-cols-2 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                  {HIGHLIGHTS.map((item) => (
                    <div
                      key={item.label}
                      className="py-5 pr-4 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                    >
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#C5A46D] uppercase">
                        {item.label}
                      </p>
                      <p className="mt-2 font-serif text-xl font-semibold text-[#F7F2E9]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs text-[#9C968B]">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Education — Refined Architectural Timeline */}
      <section
        id="education"
        className="py-24 sm:py-32"
        aria-labelledby="education-heading"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.24em] text-[#C5A46D] uppercase">
                02 / Education &amp; Academic Journey
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                id="education-heading"
                className="font-serif text-3xl font-semibold tracking-tight text-[#F7F2E9] sm:text-4xl lg:text-5xl"
              >
                Architectural Timeline
              </h2>
              <p className="max-w-md text-sm text-[#B8B2A7]">
                Structured legal training uniting constitutional doctrine,
                procedural codes, and active courtroom &amp; conference
                scholarship.
              </p>
            </div>
          </Reveal>

          <div className="relative mt-14 pl-8 sm:pl-12">
            {/* Vertical bronze architectural axis */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-px bg-gradient-to-b from-[#C5A46D] via-[#8A6B3E]/60 to-transparent sm:left-4"
            />

            <div className="space-y-10">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.institution} delay={0.1 + idx * 0.1}>
                  <article className="relative rounded-xl border border-white/10 bg-[#0d0f14]/82 p-7 backdrop-blur-md transition-colors hover:border-[#C5A46D]/45 sm:p-9">
                    {/* Bronze architectural node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-9 -left-[26px] flex h-4 w-4 items-center justify-center rounded-full border border-[#C5A46D] bg-[#0B0D11] sm:-left-[39px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" />
                    </span>

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-4">
                        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C5A46D]/35 bg-[#C5A46D]/10 text-[#C5A46D] sm:inline-flex">
                          {idx === 0 ? (
                            <GraduationCap className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <BookOpen className="h-5 w-5" aria-hidden="true" />
                          )}
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl font-semibold text-[#F7F2E9] sm:text-3xl">
                            {edu.institution}
                          </h3>
                          <p className="mt-1.5 text-sm font-medium text-[#D8D3C8] sm:text-base">
                            {edu.degree}
                          </p>
                          <p className="mt-2 font-mono text-xs text-[#C5A46D]">
                            {edu.details} · {edu.location}
                          </p>
                        </div>
                      </div>

                      <span className="self-start rounded-full border border-[#C5A46D]/35 bg-[#C5A46D]/10 px-4 py-1 font-mono text-xs tracking-wider text-[#DECBA6]">
                        {edu.period}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
