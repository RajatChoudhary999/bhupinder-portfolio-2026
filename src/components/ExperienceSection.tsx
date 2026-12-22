import React from "react";
import { education, experiences } from "@/data/portfolio";
import { CheckIcon } from "@/components/Icons";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-[#F3F5F8] border-b border-[#0A192F]/12 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2.5 border-b border-[#0A192F]/12 pb-8">
          <h2 className="font-display text-3xl font-bold text-[#0A192F] sm:text-4xl text-balance">
            Work experience
          </h2>
          <p className="max-w-[60ch] text-base leading-relaxed text-[#5B6B7F] text-pretty">
            Progression from full-stack intern to leading backend microservices,
            real-time document systems, and a team of 4 junior developers.
          </p>
        </div>

        {/* Chronological Vertical Rail */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-3.5 top-6 w-px bg-[#0A192F]/18 sm:left-5"
          />

          <ol className="space-y-8">
            {experiences.map((exp, index) => (
              <li
                key={exp.company}
                className="relative pl-10 sm:pl-14"
              >
                {/* Chronological Milestone Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-3.5 top-7 -translate-x-1/2 -translate-y-1/2 sm:left-5"
                >
                  {exp.isCurrent ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#F3F5F8] bg-[#1D5BFF] shadow-sm">
                      <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />
                    </span>
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#F3F5F8] bg-[#0A192F] text-[#FFFFFF]">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                  )}
                </div>

                <article className="rounded-2xl border border-[#0A192F]/14 bg-[#FFFFFF] p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#0A192F]/10 pb-5">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6B7F]">
                        <span className="font-mono tabular-nums text-[#1D5BFF] font-semibold">
                          0{experiences.length - index}
                        </span>
                        <span aria-hidden="true" className="text-[#0A192F]/25">/</span>
                        <span>{exp.domain}</span>
                        {exp.isCurrent ? (
                          <span className="rounded-md bg-[#1D5BFF]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1D5BFF]">
                            Current
                          </span>
                        ) : null}
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0A192F] sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#243447]">
                        {exp.company}
                      </p>
                    </div>

                    <div className="sm:text-right font-mono text-xs text-[#5B6B7F] space-y-0.5">
                      <p className="font-semibold text-[#0A192F] tabular-nums">
                        {exp.period}
                      </p>
                      <p>{exp.location}</p>
                    </div>
                  </div>

                  <p className="mt-4 max-w-[68ch] text-sm sm:text-base leading-relaxed text-[#243447]">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#243447]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D5BFF]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#0A192F]/10 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        translate="no"
                        className="rounded-md border border-[#0A192F]/12 bg-[#F3F5F8] px-2.5 py-1 font-mono text-[11px] text-[#0A192F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Education Block */}
        <div className="mt-14 pt-10 border-t border-[#0A192F]/12">
          <h3 className="font-display text-2xl font-bold text-[#0A192F] mb-5">
            Education
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-[#0A192F]/14 bg-[#FFFFFF] p-5 sm:p-6 flex flex-col justify-between gap-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-[#0A192F]">
                    {edu.degree}
                  </h4>
                  <span className="font-mono text-xs font-semibold text-[#1D5BFF] tabular-nums">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm text-[#5B6B7F]">
                  {edu.institution}, {edu.location}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
