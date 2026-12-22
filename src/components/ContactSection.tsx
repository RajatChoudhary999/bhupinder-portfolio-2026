"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { profile, resolveResumeHref } from "@/data/portfolio";
import {
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";

type CopyState = "idle" | "copied" | "fallback";

export default function ContactSection() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeLink = resolveResumeHref(profile.resumePdfHref);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setCopyState("idle");
      resetTimerRef.current = null;
    }, 2600);
  };

  const handleCopyEmail = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        setCopyState("copied");
        scheduleReset();
        return;
      }
    } catch {
      // Fall through to legacy selection copy fallback
    }

    let textarea: HTMLTextAreaElement | null = null;
    try {
      textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, profile.email.length);
      const succeeded = document.execCommand("copy");
      if (succeeded) {
        setCopyState("copied");
        scheduleReset();
      } else {
        setCopyState("fallback");
      }
    } catch {
      setCopyState("fallback");
    } finally {
      textarea?.remove();
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-[#F3F5F8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#163152] bg-[#0A192F] bg-navy-grid p-5 text-[#F3F5F8] sm:p-10 lg:p-14">
          <div className="max-w-3xl space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#FFFFFF] leading-[1.1] sm:text-4xl lg:text-5xl text-balance">
              Available for senior full-stack and backend architecture roles.
            </h2>

            <p className="max-w-[60ch] text-base sm:text-lg leading-relaxed text-[#C7D4E5] text-pretty">
              Currently leading full-stack delivery and mentoring 4 junior
              developers at NLD India Software. Reach out directly for senior
              engineering roles, multi-tenant SaaS architecture, or AI OCR and MCP
              collaborations.
            </p>

            {/* Primary Contact Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1D5BFF] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1546CC]"
              >
                <MailIcon className="h-4 w-4" />
                <span>Send email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex max-w-full min-w-0 items-center gap-2 rounded-xl border border-[#F3F5F8]/22 bg-[#163152] px-4 py-3 font-mono text-xs font-medium text-[#F3F5F8] transition-colors hover:border-[#5B8EFF] hover:bg-[#1E3F66] cursor-pointer"
              >
                {copyState === "copied" ? (
                  <>
                    <CheckIcon className="h-4 w-4 shrink-0 text-[#6EE7B7]" />
                    <span className="truncate">Email copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-4 w-4 shrink-0 text-[#93B4FF]" />
                    <span className="truncate">Copy email</span>
                  </>
                )}
              </button>

              {resumeLink.isExternal ? (
                <a
                  href={resumeLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#F3F5F8]/22 bg-transparent px-4 py-3 text-sm font-semibold text-[#F3F5F8] transition-colors hover:border-[#F3F5F8]/45 hover:bg-[#163152]"
                >
                  <FileTextIcon className="h-4 w-4 text-[#93B4FF]" />
                  <span>Open resume</span>
                </a>
              ) : (
                <Link
                  href={resumeLink.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#F3F5F8]/22 bg-transparent px-4 py-3 text-sm font-semibold text-[#F3F5F8] transition-colors hover:border-[#F3F5F8]/45 hover:bg-[#163152]"
                >
                  <FileTextIcon className="h-4 w-4 text-[#93B4FF]" />
                  <span>Open resume</span>
                </Link>
              )}
            </div>

            <div aria-live="polite" className="min-h-5">
              {copyState === "copied" ? (
                <span className="sr-only">Email copied to clipboard.</span>
              ) : null}
              {copyState === "fallback" ? (
                <p className="break-all font-mono text-xs text-[#93B4FF]">
                  Clipboard blocked by browser. Copy directly: {profile.email}
                </p>
              ) : null}
            </div>

            {/* Direct Metadata & Social Links */}
            <div className="pt-6 border-t border-[#F3F5F8]/14 flex flex-wrap items-center justify-between gap-4 text-sm text-[#C7D4E5]">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="inline-flex items-center gap-2">
                  <MapPinIcon className="h-4 w-4 text-[#93B4FF]" />
                  <span>
                    {profile.location} / {profile.workLocation}
                  </span>
                </span>
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-xs tabular-nums transition-colors hover:text-[#FFFFFF]"
                >
                  <PhoneIcon className="h-4 w-4 text-[#93B4FF]" />
                  <span>{profile.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex items-center gap-5">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F3F5F8] transition-colors hover:text-[#93B4FF]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F3F5F8] transition-colors hover:text-[#93B4FF]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
