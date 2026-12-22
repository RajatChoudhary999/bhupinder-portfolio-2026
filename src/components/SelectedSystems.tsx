"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  projects,
  resolveProjectLink,
  type ProjectItem,
} from "@/data/portfolio";
import DocuVibesConsole from "@/components/consoles/DocuVibesConsole";
import ClearPortConsole from "@/components/consoles/ClearPortConsole";
import FluentiaConsole from "@/components/consoles/FluentiaConsole";
import { CheckIcon, ExternalLinkIcon } from "@/components/Icons";

function renderConsole(projectId: ProjectItem["id"]) {
  switch (projectId) {
    case "docuvibes":
      return <DocuVibesConsole />;
    case "clearport":
      return <ClearPortConsole />;
    case "fluentia":
      return <FluentiaConsole />;
  }
}

export default function SelectedSystems() {
  const [activeId, setActiveId] = useState<ProjectItem["id"]>("docuvibes");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const currentProject =
    projects.find((item) => item.id === activeId) ?? projects[0];
  const projectLink = resolveProjectLink(currentProject);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % projects.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + projects.length) % projects.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = projects.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setActiveId(projects[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-[#F3F5F8] border-b border-[#0A192F]/12 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Project Tabs */}
        <div className="flex flex-col gap-6 border-b border-[#0A192F]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-3xl font-bold text-[#0A192F] sm:text-4xl text-balance">
              Selected systems
            </h2>
            <p className="max-w-[60ch] text-base leading-relaxed text-[#5B6B7F] text-pretty">
              Production platforms built from scratch or extended in active client
              deployments, paired with interactive simulations of their core pipelines.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Production projects"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#0A192F]/14 bg-[#E8EDF4] p-1.5"
          >
            {projects.map((project, index) => {
              const selected = project.id === activeId;
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="panel-selected-system"
                  id={`tab-${project.id}`}
                  tabIndex={selected ? 0 : -1}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  onClick={() => setActiveId(project.id)}
                  className={`relative rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "text-[#FFFFFF]"
                      : "text-[#243447] hover:text-[#0A192F]"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="active-project-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#0A192F]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{project.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Project Spread */}
        <div
          id="panel-selected-system"
          role="tabpanel"
          aria-labelledby={`tab-${currentProject.id}`}
          className="mt-8 rounded-2xl border border-[#0A192F]/14 bg-[#FFFFFF] p-6 sm:p-8 lg:p-10"
        >
          {/* Spread Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0A192F]/12 pb-6">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#5B6B7F]">
                <span className="font-semibold text-[#1D5BFF]">
                  {currentProject.role}
                </span>
                <span aria-hidden="true" className="text-[#0A192F]/25">/</span>
                <span>{currentProject.category}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0A192F] sm:text-3xl">
                {currentProject.name}
              </h3>
            </div>

            {projectLink.kind === "link" ? (
              <a
                href={projectLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1D5BFF] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1546CC]"
              >
                <span>{projectLink.label}</span>
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#0F8A5F]/30 bg-[#0F8A5F]/8 px-3 py-1.5 font-mono text-xs font-medium text-[#0A5E40]">
                <span className="h-2 w-2 rounded-full bg-[#0F8A5F]" />
                <span>{projectLink.label}</span>
              </span>
            )}
          </div>

          {/* Two-Column Content: Narrative + Live Interactive Console */}
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-10">
            <div className="min-w-0 space-y-6">
              <p className="max-w-[64ch] text-base leading-relaxed font-medium text-[#0A192F]">
                {currentProject.summary}
              </p>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-[#5B6B7F]">
                  Problem
                </h4>
                <p className="max-w-[64ch] text-sm sm:text-base leading-relaxed text-[#243447]">
                  {currentProject.challenge}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-[#5B6B7F]">
                  Architecture
                </h4>
                <p className="max-w-[64ch] text-sm sm:text-base leading-relaxed text-[#243447]">
                  {currentProject.architecture}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-semibold text-[#5B6B7F]">
                  Shipped outcomes
                </h4>
                <ul className="space-y-2">
                  {currentProject.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#243447]"
                    >
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1D5BFF]/12 text-[#1D5BFF]">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#0A192F]/10">
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.stack.map((tech) => (
                    <span
                      key={tech}
                      translate="no"
                      className="rounded-md border border-[#0A192F]/12 bg-[#F3F5F8] px-2.5 py-1 font-mono text-xs text-[#0A192F]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  {renderConsole(currentProject.id)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
