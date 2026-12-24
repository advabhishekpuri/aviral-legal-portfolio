"use client";

import { Mail, Phone, Download, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-white/10 bg-gradient-to-b from-[#0b0d11]/80 via-[#090b0f]/95 to-[#090b0f] pt-28 pb-14 text-[#F3EEE5] backdrop-blur-sm"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.24em] text-[#C5A46D] uppercase">
              08 / Contact &amp; Chambers Directory
            </span>
            <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <h2
                id="contact-heading"
                className="font-serif text-3xl leading-[1.1] font-semibold tracking-tight text-[#F7F2E9] sm:text-5xl"
              >
                Open to judicial, chamber, law firm, corporate, and in-house{" "}
                <span className="italic text-[#C5A46D]">legal internships.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-5 flex items-center gap-2 text-sm text-[#B8B2A7]">
                <MapPin className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <span>{PROFILE.locations}</span>
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={PROFILE.cvDownloadPath}
                  download={PROFILE.cvDownloadFilename}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C5A46D] px-7 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#0B0D11] uppercase transition-all hover:bg-[#D9B982] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#F3EEE5] uppercase transition-all hover:border-[#C5A46D] hover:text-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.16}>
              <div className="space-y-4 rounded-2xl border border-white/10 bg-[#12151c]/90 p-7">
                <a
                  href={PROFILE.emailHref}
                  className="group flex items-center justify-between gap-4 border-b border-white/10 pb-4 transition-colors hover:text-[#C5A46D]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-widest text-[#9A958B] uppercase">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium">{PROFILE.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9A958B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A46D]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="group flex items-center justify-between gap-4 transition-colors hover:text-[#C5A46D]"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] tracking-widest text-[#9A958B] uppercase">
                        Telephone
                      </p>
                      <p className="text-sm font-medium">{PROFILE.phone}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9A958B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A46D]" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#8C877D] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.displayName}. All information
            sourced directly from the authoritative curriculum vitae.
          </p>
          <p className="font-mono text-[11px]">
            The Chambers · Real-time 3D Legal Architecture
          </p>
        </div>
      </div>
    </footer>
  );
}
