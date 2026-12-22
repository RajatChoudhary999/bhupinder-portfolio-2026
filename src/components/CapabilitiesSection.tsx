import React from "react";
import {
  capabilityPillars,
  type CapabilityPillar,
} from "@/data/portfolio";
import {
  CloudIcon,
  CpuIcon,
  DatabaseIcon,
  LayersIcon,
  TerminalIcon,
} from "@/components/Icons";

function PillarIcon({ id }: { id: CapabilityPillar["id"] }) {
  const className = "h-4 w-4 text-[#1D5BFF]";
  switch (id) {
    case "backend":
      return <TerminalIcon className={className} />;
    case "cloud":
      return <CloudIcon className={className} />;
    case "ai":
      return <CpuIcon className={className} />;
    case "databases":
      return <DatabaseIcon className={className} />;
    case "frontend":
      return <LayersIcon className={className} />;
  }
}

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-20 bg-[#FFFFFF] border-b border-[#0A192F]/12 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2.5 pb-10">
          <h2 className="font-display text-3xl font-bold text-[#0A192F] sm:text-4xl text-balance">
            Technical capabilities
          </h2>
          <p className="max-w-[60ch] text-base leading-relaxed text-[#5B6B7F] text-pretty">
            Core technologies and architectural patterns used across backend
            microservices, Azure cloud infrastructure, AI OCR pipelines, and web
            frontends.
          </p>
        </div>

        {/* Architectural Specification Matrix */}
        <div className="rounded-2xl border border-[#0A192F]/14 bg-[#F3F5F8] divide-y divide-[#0A192F]/12 overflow-hidden">
          {capabilityPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[0.38fr_0.62fr] lg:items-start lg:gap-8"
            >
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#0A192F]/12 bg-[#FFFFFF]">
                    <PillarIcon id={pillar.id} />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0A192F]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#5B6B7F] pl-[42px]">
                  {pillar.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pl-[42px] lg:pl-0 lg:pt-1">
                {pillar.items.map((skill) => (
                  <span
                    key={skill}
                    translate="no"
                    className="rounded-md border border-[#0A192F]/12 bg-[#FFFFFF] px-2.5 py-1.5 font-mono text-xs text-[#0A192F]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
