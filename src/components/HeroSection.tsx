"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { profile, resolveResumeHref } from "@/data/portfolio";
import HeroWorkbench from "@/components/HeroWorkbench";
import {
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/Icons";

const FOCUS_STACK = [
  "Node.js & Express",
  "TypeScript",
  "React & Angular",
  "Microsoft Azure",
  "Docker",
  "MCP & AI OCR",
  "PostgreSQL & MySQL",
] as const;

export default function HeroSection() {
  const resumeLink = resolveResumeHref(profile.resumePdfHref);

  return (
    <section
      id="top"
      className="relative bg-[#F3F5F8] bg-blueprint-grid border-b border-[#0A192F]/12"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
        <div className="grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-12">
          {/* Left Column: Narrative & Primary Actions (immediately visible for fast LCP) */}
          <div className="min-w-0 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#5B6B7F]">
              <span className="font-semibold text-[#0A192F]">{profile.role}</span>
              <span aria-hidden="true" className="text-[#0A192F]/25">/</span>
              <span>{profile.location} &amp; {profile.workLocation}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0A192F] leading-[1.06] sm:text-5xl lg:text-[3.65rem] text-balance">
              {profile.headline}
            </h1>

            <p className="max-w-[60ch] text-base sm:text-lg leading-relaxed text-[#243447] text-pretty">
              4+ years shipping backend-heavy Node.js, TypeScript, and React systems
              across 3 organizations, while mentoring 4 junior developers. Builder of{" "}
              <span className="font-semibold text-[#0A192F]">DocuVibes</span> (serving 4
              client organizations) and creator of{" "}
              <span className="font-semibold text-[#0A192F]">ClearPort</span>.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-xl bg-[#1D5BFF] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1546CC]"
              >
                Inspect projects
              </a>

              {resumeLink.isExternal ? (
                <a
                  href={resumeLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0A192F]/22 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0A192F] transition-colors hover:border-[#0A192F]/50 hover:bg-[#E8EDF4]/60"
                >
                  <FileTextIcon className="h-4 w-4 text-[#1D5BFF]" />
                  <span>Open resume</span>
                </a>
              ) : (
                <Link
                  href={resumeLink.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0A192F]/22 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0A192F] transition-colors hover:border-[#0A192F]/50 hover:bg-[#E8EDF4]/60"
                >
                  <FileTextIcon className="h-4 w-4 text-[#1D5BFF]" />
                  <span>Open resume</span>
                </Link>
              )}

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bhupendra Kanyal GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#0A192F]/16 bg-[#FFFFFF] px-3.5 py-3 text-sm font-medium text-[#0A192F] transition-colors hover:border-[#1D5BFF] hover:text-[#1D5BFF]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bhupendra Kanyal LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#0A192F]/16 bg-[#FFFFFF] px-3.5 py-3 text-sm font-medium text-[#0A192F] transition-colors hover:border-[#1D5BFF] hover:text-[#1D5BFF]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Quiet Core Stack Strip */}
            <div className="pt-6 border-t border-[#0A192F]/12">
              <p className="text-xs font-medium text-[#5B6B7F] mb-2.5">
                Core production stack
              </p>
              <div className="flex flex-wrap gap-2">
                {FOCUS_STACK.map((item) => (
                  <span
                    key={item}
                    translate="no"
                    className="rounded-md border border-[#0A192F]/12 bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs text-[#0A192F]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Document-to-MCP Pipeline Workbench */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <HeroWorkbench />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
