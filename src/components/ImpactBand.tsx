import React from "react";
import { impactMetrics } from "@/data/portfolio";

export default function ImpactBand() {
  return (
    <section
      aria-label="Engineering impact and leadership metrics"
      className="bg-[#0A192F] text-[#F3F5F8] border-b border-[#163152]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-5 lg:gap-x-0 divide-y sm:divide-y-0 lg:divide-x divide-[#F3F5F8]/12">
          {impactMetrics.map((metric) => (
            <div
              key={metric.value}
              className="py-7 sm:py-8 sm:border-b sm:border-[#F3F5F8]/12 sm:last:border-b-0 lg:border-b-0 lg:px-6 first:lg:pl-0 last:lg:pr-0 space-y-1.5"
            >
              <p className="font-display tabular-nums text-2xl sm:text-[1.65rem] font-bold text-[#FFFFFF] leading-tight">
                {metric.value}
              </p>
              <p className="text-xs font-semibold text-[#93B4FF]">
                {metric.label}
              </p>
              <p className="text-xs leading-relaxed text-[#C7D4E5]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
