"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  navItems,
  profile,
  resolveResumeHref,
} from "@/data/portfolio";
import {
  CloseIcon,
  FileTextIcon,
  MailIcon,
  MenuIcon,
} from "@/components/Icons";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const resumeLink = resolveResumeHref(profile.resumePdfHref);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#0A192F]/12 bg-[#F3F5F8]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 min-w-0"
          aria-label={`${profile.name} home`}
        >
          <span
            translate="no"
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A192F] font-display text-sm font-bold text-[#F3F5F8] transition-colors group-hover:bg-[#163152]"
          >
            {profile.initials}
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#F3F5F8] bg-[#1D5BFF]" />
          </span>
          <span className="flex flex-col min-w-0">
            <span className="truncate font-display text-base font-bold text-[#0A192F] leading-tight">
              {profile.name}
            </span>
            <span className="hidden sm:block truncate text-xs text-[#5B6B7F] leading-tight">
              {profile.role}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#243447]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 transition-colors hover:text-[#1D5BFF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {resumeLink.isExternal ? (
            <a
              href={resumeLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0A192F]/20 bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#0A192F] transition-colors hover:border-[#0A192F]/45 hover:bg-[#E8EDF4]/50"
            >
              <FileTextIcon className="h-3.5 w-3.5 text-[#1D5BFF]" />
              <span>Resume</span>
            </a>
          ) : (
            <Link
              href={resumeLink.href}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0A192F]/20 bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#0A192F] transition-colors hover:border-[#0A192F]/45 hover:bg-[#E8EDF4]/50"
            >
              <FileTextIcon className="h-3.5 w-3.5 text-[#1D5BFF]" />
              <span>Resume</span>
            </Link>
          )}

          <a
            href={`mailto:${profile.email}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#1D5BFF] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1546CC]"
          >
            <MailIcon className="h-3.5 w-3.5" />
            <span>Email me</span>
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuOpen ? "mobile-nav" : undefined}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#0A192F]/20 bg-[#FFFFFF] p-2 text-[#0A192F] transition-colors hover:bg-[#E8EDF4] cursor-pointer"
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-[#0A192F]/12 bg-[#FFFFFF] px-4 py-4 overscroll-contain"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0A192F] transition-colors hover:bg-[#F3F5F8] hover:text-[#1D5BFF]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#0A192F]/10 flex flex-col gap-2">
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D5BFF] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1546CC]"
              >
                <MailIcon className="h-4 w-4" />
                <span>Email me</span>
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
