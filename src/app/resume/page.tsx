import React from "react";
import type { Metadata } from "next";
import ResumePrintToolbar from "@/components/ResumePrintToolbar";
import {
  capabilityPillars,
  education,
  experiences,
  profile,
  projects,
  resolveProjectLink,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} | Resume`,
  description: `Printable resume for ${profile.name}, ${profile.role}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#F3F5F8] pb-16 text-[#243447] print:min-h-0 print:bg-white print:pb-0">
      <ResumePrintToolbar />

      <main className="mx-auto mt-6 max-w-[840px] px-4 sm:px-6 print:mt-0 print:max-w-none print:px-0">
        <article className="print-sheet rounded-2xl border border-[#0A192F]/14 bg-[#FFFFFF] p-6 shadow-sm sm:p-10 space-y-7">
          {/* Header */}
          <header className="border-b-2 border-[#0A192F] pb-5 space-y-2">
            <h1 className="font-display text-3xl font-extrabold text-[#0A192F] sm:text-4xl">
              {profile.name}
            </h1>
            <p className="font-mono text-xs font-semibold text-[#1D5BFF]">
              {profile.role} | {profile.stackLine}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-[#5B6B7F]">
              <span>{profile.location}</span>
              <a
                href={profile.phoneHref}
                className="font-mono text-[#0A192F] hover:text-[#1D5BFF]"
              >
                {profile.phoneDisplay}
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[#0A192F] hover:text-[#1D5BFF]"
              >
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D5BFF] underline underline-offset-2"
              >
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D5BFF] underline underline-offset-2"
              >
                GitHub
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="space-y-2">
            <h2 className="border-b border-[#0A192F]/15 pb-1 font-display text-base font-bold text-[#0A192F]">
              Professional summary
            </h2>
            <p className="text-sm leading-relaxed text-[#243447]">
              {profile.summary}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="space-y-2.5">
            <h2 className="border-b border-[#0A192F]/15 pb-1 font-display text-base font-bold text-[#0A192F]">
              Technical skills
            </h2>
            <dl className="space-y-1.5 text-sm">
              {capabilityPillars.map((pillar) => (
                <div key={pillar.id} className="grid gap-1 sm:grid-cols-[190px_1fr]">
                  <dt className="font-semibold text-[#0A192F]">{pillar.title}</dt>
                  <dd className="text-[#243447]">{pillar.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Work Experience */}
          <section className="space-y-4">
            <h2 className="border-b border-[#0A192F]/15 pb-1 font-display text-base font-bold text-[#0A192F]">
              Work experience
            </h2>
            <div className="space-y-5">
              {experiences.map((exp) => (
                <div key={exp.company} className="space-y-1.5 print:break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0A192F]">
                      {exp.role}, {exp.company} ({exp.domain})
                    </h3>
                    <span className="font-mono text-xs text-[#5B6B7F] tabular-nums">
                      {exp.period} | {exp.location}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed text-[#243447]">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-3.5">
            <h2 className="border-b border-[#0A192F]/15 pb-1 font-display text-base font-bold text-[#0A192F]">
              Projects
            </h2>
            <div className="space-y-3.5">
              {projects.map((project) => {
                const link = resolveProjectLink(project);
                return (
                  <div key={project.id} className="space-y-1 print:break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#0A192F]">
                        {project.name} ({project.role})
                      </h3>
                      {link.kind === "link" ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-[#1D5BFF] underline underline-offset-2"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-[#0A5E40]">
                          {link.label}
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-[11px] text-[#5B6B7F]">
                      {project.stack.join(", ")}
                    </p>
                    <p className="text-sm leading-relaxed text-[#243447]">
                      {project.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-2.5">
            <h2 className="border-b border-[#0A192F]/15 pb-1 font-display text-base font-bold text-[#0A192F]">
              Education
            </h2>
            <div className="space-y-1.5 text-sm">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <p className="text-[#243447]">
                    <span className="font-semibold text-[#0A192F]">{edu.degree}</span>,{" "}
                    {edu.institution}, {edu.location}
                  </p>
                  <span className="font-mono text-xs text-[#5B6B7F] tabular-nums">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
