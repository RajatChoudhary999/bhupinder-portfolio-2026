import React from "react";
import Link from "next/link";
import { profile, resolveResumeHref } from "@/data/portfolio";

export default function Footer() {
  const resumeLink = resolveResumeHref(profile.resumePdfHref);

  return (
    <footer className="border-t border-[#0A192F]/12 bg-[#FFFFFF] py-10 text-sm text-[#5B6B7F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-[#0A192F]">
              {profile.name}
            </p>
            <p className="font-mono text-xs text-[#5B6B7F]">
              {profile.stackLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#243447]">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1D5BFF]"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1D5BFF]"
            >
              LinkedIn
            </a>
            {resumeLink.isExternal ? (
              <a
                href={resumeLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#1D5BFF]"
              >
                Resume
              </a>
            ) : (
              <Link
                href={resumeLink.href}
                className="transition-colors hover:text-[#1D5BFF]"
              >
                Resume
              </Link>
            )}
            <a
              href="#top"
              className="text-[#0A192F] transition-colors hover:text-[#1D5BFF]"
            >
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-[#0A192F]/10 pt-5 text-xs text-[#5B6B7F]">
          &copy; 2026 {profile.name}. Built with Next.js, TypeScript, and Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
