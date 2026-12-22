"use client";

import React, { useState } from "react";
import {
  CLEARPORT_WORKFLOWS,
  simulateClearPortWebhook,
  type ClearPortWebhookReceipt,
  type ClearPortWorkflowId,
} from "@/lib/consoleHelpers";
import { CheckIcon, DatabaseIcon } from "@/components/Icons";

export default function ClearPortConsole() {
  const [workflowId, setWorkflowId] = useState<ClearPortWorkflowId>("bol");
  const [eventCounter, setEventCounter] = useState(0);
  const [lastReceipt, setLastReceipt] =
    useState<ClearPortWebhookReceipt | null>(null);

  const workflow =
    CLEARPORT_WORKFLOWS.find((item) => item.id === workflowId) ??
    CLEARPORT_WORKFLOWS[0];

  const handleSelectWorkflow = (nextId: ClearPortWorkflowId) => {
    setWorkflowId(nextId);
    setLastReceipt(null);
  };

  const handleTriggerWebhook = () => {
    const nextSequence = eventCounter + 1;
    setEventCounter(nextSequence);
    setLastReceipt(simulateClearPortWebhook(workflowId, nextSequence));
  };

  return (
    <div className="min-w-0 rounded-xl border border-[#163152] bg-[#0A192F] text-[#F3F5F8] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F5F8]/12 bg-[#071224] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <DatabaseIcon className="h-4 w-4 shrink-0 text-[#5B8EFF]" />
          <span className="truncate font-mono text-xs font-medium text-[#E8EDF4]">
            5-Workflow Container OCR Console
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#93B4FF]">
          PostgreSQL + REST
        </span>
      </div>

      <div className="p-4 space-y-4">
        {/* 5 Document Workflow Tabs */}
        <div
          role="group"
          aria-label="ClearPort container document workflows"
          className="flex flex-wrap gap-1.5"
        >
          {CLEARPORT_WORKFLOWS.map((item) => {
            const selected = item.id === workflowId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectWorkflow(item.id)}
                className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  selected
                    ? "border-[#1D5BFF] bg-[#163152] text-[#FFFFFF]"
                    : "border-[#F3F5F8]/12 bg-[#0D213B] text-[#B4C4D8] hover:border-[#F3F5F8]/30 hover:text-[#FFFFFF]"
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Active Workflow Inspection & OCR Output */}
        <div className="rounded-xl border border-[#F3F5F8]/12 bg-[#0D213B] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#F3F5F8]/10">
            <div>
              <p className="font-mono text-xs font-semibold text-[#FFFFFF]">
                {workflow.label}
              </p>
              <p className="font-mono text-[11px] text-[#9BB0CA]">
                Container {workflow.containerRef}
              </p>
            </div>
            <span className="rounded-md bg-[#0F8A5F]/20 px-2 py-0.5 font-mono text-[11px] font-medium text-[#6EE7B7] tabular-nums">
              OCR {workflow.confidence}
            </span>
          </div>

          <dl className="space-y-2 font-mono text-[11px]">
            {workflow.fields.map((field) => (
              <div
                key={field.key}
                className="flex items-baseline justify-between gap-3"
              >
                <dt className="shrink-0 text-[#8FA4BE]">{field.key}</dt>
                <dd className="truncate text-right font-medium text-[#F3F5F8]">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="pt-2.5 border-t border-[#F3F5F8]/10 flex items-center gap-2 font-mono text-[11px] text-[#C7D4E5]">
            <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
            <span className="truncate">{workflow.inspectionState}</span>
          </div>
        </div>

        {/* Interactive Webhook Simulator */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={handleTriggerWebhook}
            className="w-full rounded-lg bg-[#1D5BFF] px-4 py-2.5 font-mono text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1546CC] cursor-pointer"
          >
            Trigger webhook event
          </button>

          <div aria-live="polite">
            {lastReceipt ? (
              <div className="min-w-0 overflow-x-auto rounded-lg border border-[#0F8A5F]/40 bg-[#071224] p-3 font-mono text-[11px] text-[#D8E3F0] space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#6EE7B7]">
                    HTTP {lastReceipt.httpStatus} OK
                  </span>
                  <span className="text-[#9BB0CA] tabular-nums">
                    {lastReceipt.eventId} ({lastReceipt.latencyMs}ms)
                  </span>
                </div>
                <p className="text-[#93B4FF] break-all">{lastReceipt.dbWrite}</p>
              </div>
            ) : (
              <div className="rounded-lg border border-[#F3F5F8]/10 bg-[#071224] px-3 py-2.5 font-mono text-[11px] text-[#8FA4BE]">
                Waiting for inbound webhook on{" "}
                <span className="break-all text-[#C7D4E5]">{workflow.webhookEvent}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
