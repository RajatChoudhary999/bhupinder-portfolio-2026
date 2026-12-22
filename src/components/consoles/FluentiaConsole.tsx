"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FLUENTIA_STAGES,
  getFluentiaStagePayload,
} from "@/lib/consoleHelpers";
import { CheckIcon, LayersIcon } from "@/components/Icons";

export default function FluentiaConsole() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearScheduledTimers = () => {
    for (const timer of timersRef.current) {
      clearTimeout(timer);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, []);

  const handleSelectStage = (index: number) => {
    clearScheduledTimers();
    setIsRunning(false);
    setActiveIndex(index);
  };

  const handleRunPipeline = () => {
    clearScheduledTimers();
    setIsRunning(true);
    setActiveIndex(0);

    FLUENTIA_STAGES.slice(1).forEach((_, offset) => {
      const targetIndex = offset + 1;
      const timer = setTimeout(() => {
        setActiveIndex(targetIndex);
        if (targetIndex === FLUENTIA_STAGES.length - 1) {
          setIsRunning(false);
        }
      }, targetIndex * 520);
      timersRef.current.push(timer);
    });
  };

  const currentStage = getFluentiaStagePayload(activeIndex);

  return (
    <div className="min-w-0 rounded-xl border border-[#163152] bg-[#0A192F] text-[#F3F5F8] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F5F8]/12 bg-[#071224] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <LayersIcon className="h-4 w-4 shrink-0 text-[#5B8EFF]" />
          <span className="truncate font-mono text-xs font-medium text-[#E8EDF4]">
            Workflow Orchestration Trace
          </span>
        </div>
        <button
          type="button"
          onClick={handleRunPipeline}
          className="rounded-md bg-[#1D5BFF] px-3 py-1 font-mono text-[11px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1546CC] cursor-pointer"
        >
          {isRunning ? "Running…" : "Run sample document"}
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* 4 Sequential Orchestration Steps */}
        <div
          role="group"
          aria-label="Fluentia workflow stages"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
        >
          {FLUENTIA_STAGES.map((stage, index) => {
            const isSelected = index === activeIndex;
            const isPassed = index < activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectStage(index)}
                className={`rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[#1D5BFF] bg-[#163152] text-[#FFFFFF]"
                    : isPassed
                      ? "border-[#0F8A5F]/45 bg-[#0D213B] text-[#E8EDF4]"
                      : "border-[#F3F5F8]/12 bg-[#0D213B]/70 text-[#9BB0CA] hover:border-[#F3F5F8]/30 hover:text-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center justify-between gap-1 font-mono text-[10px]">
                  <span className="tabular-nums">0{stage.stepNumber}</span>
                  {isPassed ? (
                    <CheckIcon className="h-3 w-3 text-[#34D399]" />
                  ) : null}
                </div>
                <div className="mt-1 font-mono text-[11px] font-semibold leading-snug">
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Stage Status Summary */}
        <div className="rounded-xl border border-[#F3F5F8]/12 bg-[#0D213B] p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[#FFFFFF]">
              Step {currentStage.stepNumber}: {currentStage.title}
            </span>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="rounded bg-[#0F8A5F]/20 px-2 py-0.5 font-medium text-[#6EE7B7]">
                {currentStage.statusBadge}
              </span>
              <span className="text-[#9BB0CA] tabular-nums">
                {currentStage.durationMs}ms
              </span>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[#C7D4E5]">
            {currentStage.summary}
          </p>
        </div>

        {/* Live Trace JSON */}
        <div
          aria-live="polite"
          className="min-w-0 overflow-x-auto rounded-lg border border-[#F3F5F8]/10 bg-[#071224] p-3 font-mono text-[11px] leading-relaxed text-[#D8E3F0]"
        >
          <pre className="m-0 whitespace-pre">
            {JSON.stringify(currentStage.trace, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
