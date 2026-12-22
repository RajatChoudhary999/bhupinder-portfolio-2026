"use client";

import React, { useState } from "react";
import {
  DOCUVIBES_TENANTS,
  runDocuVibesMcp,
  type DocuVibesTenantId,
  type DocuVibesTool,
} from "@/lib/consoleHelpers";
import { CloudIcon, TerminalIcon } from "@/components/Icons";

const TOOLS: readonly { id: DocuVibesTool; label: string }[] = [
  { id: "search", label: "search" },
  { id: "share", label: "share" },
  { id: "upload", label: "upload" },
  { id: "delete", label: "delete" },
];

export default function DocuVibesConsole() {
  const [tenantId, setTenantId] = useState<DocuVibesTenantId>("org_01");
  const [tool, setTool] = useState<DocuVibesTool>("search");

  const activeTenant =
    DOCUVIBES_TENANTS.find((item) => item.id === tenantId) ??
    DOCUVIBES_TENANTS[0];
  const result = runDocuVibesMcp(tenantId, tool);

  return (
    <div className="min-w-0 rounded-xl border border-[#163152] bg-[#0A192F] text-[#F3F5F8] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F5F8]/12 bg-[#071224] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <CloudIcon className="h-4 w-4 shrink-0 text-[#5B8EFF]" />
          <span className="truncate font-mono text-xs font-medium text-[#E8EDF4]">
            Multi-Tenant Isolation + MCP Runner
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#6EE7B7]">
          4 Client Orgs Active
        </span>
      </div>

      <div className="p-4 space-y-4">
        {/* Tenant Switcher */}
        <div className="space-y-2">
          <p className="font-mono text-[11px] text-[#9BB0CA]">
            Select isolated tenant partition
          </p>
          <div
            role="group"
            aria-label="DocuVibes client organizations"
            className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
          >
            {DOCUVIBES_TENANTS.map((tenant) => {
              const selected = tenant.id === tenantId;
              return (
                <button
                  key={tenant.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTenantId(tenant.id)}
                  className={`min-w-0 rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                    selected
                      ? "border-[#1D5BFF] bg-[#163152] text-[#FFFFFF]"
                      : "border-[#F3F5F8]/12 bg-[#0D213B] text-[#B4C4D8] hover:border-[#F3F5F8]/30 hover:text-[#FFFFFF]"
                  }`}
                >
                  <div className="font-mono text-[11px] font-semibold">
                    {tenant.name}
                  </div>
                  <div className="truncate text-[10px] text-[#8FA4BE]">
                    {tenant.sector}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tenant Infrastructure Telemetry */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-xl border border-[#F3F5F8]/12 bg-[#0D213B] p-3 font-mono text-[11px]">
          <div className="min-w-0">
            <dt className="text-[10px] text-[#8FA4BE]">Azure Storage Container</dt>
            <dd className="mt-0.5 truncate text-[#F3F5F8]">
              {activeTenant.blobContainer}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[10px] text-[#8FA4BE]">Microsoft Graph Identity</dt>
            <dd className="mt-0.5 truncate text-[#6EE7B7]">
              {activeTenant.graphAuth}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[10px] text-[#8FA4BE]">Dockerized OCR Worker</dt>
            <dd className="mt-0.5 truncate text-[#F3F5F8]">
              {activeTenant.workerPod}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[10px] text-[#8FA4BE]">Indexed Documents</dt>
            <dd className="mt-0.5 tabular-nums text-[#93B4FF] font-semibold">
              {activeTenant.indexedDocs.toLocaleString("en-US")} files
            </dd>
          </div>
        </dl>

        {/* MCP Server Action Controls */}
        <div className="rounded-xl border border-[#F3F5F8]/12 bg-[#071224] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#C7D4E5]">
              <TerminalIcon className="h-3.5 w-3.5 text-[#5B8EFF]" />
              <span>MCP Server Tool</span>
            </div>
            <span className="font-mono text-[11px] text-[#6EE7B7] tabular-nums">
              {result.status} ({result.latencyMs}ms)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {TOOLS.map((item) => {
              const pressed = tool === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setTool(item.id)}
                  translate="no"
                  className={`rounded-md py-1.5 text-center font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    pressed
                      ? "bg-[#1D5BFF] text-[#FFFFFF]"
                      : "border border-[#F3F5F8]/14 bg-[#0D213B] text-[#C7D4E5] hover:border-[#5B8EFF] hover:text-[#FFFFFF]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="min-w-0 overflow-x-auto rounded-lg border border-[#F3F5F8]/10 bg-[#0A192F] p-3 font-mono text-[11px] leading-relaxed text-[#D8E3F0]"
          >
            <div className="mb-1.5 text-[#93B4FF]">{`> ${result.command}`}</div>
            <pre className="m-0 whitespace-pre">
              {JSON.stringify(result.body, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
