"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  HERO_DOCUMENTS,
  runHeroMcpTool,
  type HeroDocId,
  type HeroMcpTool,
} from "@/lib/consoleHelpers";
import { CheckIcon, ScanIcon, TerminalIcon } from "@/components/Icons";

const DOC_TABS: readonly { id: HeroDocId; label: string }[] = [
  { id: "invoice", label: "Invoice_ACME_04.pdf" },
  { id: "bol", label: "Container_BoL_19.pdf" },
];

const MCP_TOOLS: readonly { id: HeroMcpTool; label: string }[] = [
  { id: "search_documents", label: "search_documents" },
  { id: "share_document", label: "share_document" },
  { id: "upload_document", label: "upload_document" },
];

export default function HeroWorkbench() {
  const [activeDoc, setActiveDoc] = useState<HeroDocId>("invoice");
  const [activeTool, setActiveTool] = useState<HeroMcpTool>("search_documents");
  const [scanCycle, setScanCycle] = useState(1);
  const [isScanning, setIsScanning] = useState(true);
  const scanTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerScan = () => {
    if (scanTimerRef.current) {
      clearTimeout(scanTimerRef.current);
    }
    setIsScanning(true);
    setScanCycle((prev) => prev + 1);
    scanTimerRef.current = setTimeout(() => {
      setIsScanning(false);
      scanTimerRef.current = null;
    }, 900);
  };

  useEffect(() => {
    scanTimerRef.current = setTimeout(() => {
      setIsScanning(false);
      scanTimerRef.current = null;
    }, 900);

    return () => {
      if (scanTimerRef.current) {
        clearTimeout(scanTimerRef.current);
      }
    };
  }, []);

  const handleSelectDoc = (docId: HeroDocId) => {
    setActiveDoc(docId);
    triggerScan();
  };

  const docSpec = HERO_DOCUMENTS[activeDoc];
  const mcpResponse = runHeroMcpTool(activeDoc, activeTool);

  return (
    <div className="min-w-0 rounded-2xl border border-[#163152] bg-[#0A192F] text-[#F3F5F8] shadow-[0_20px_50px_-24px_rgba(10,25,47,0.55)] overflow-hidden">
      {/* Console Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F5F8]/12 bg-[#071224] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 min-w-0">
          <TerminalIcon className="h-4 w-4 shrink-0 text-[#5B8EFF]" />
          <span className="truncate font-mono text-xs font-medium text-[#E8EDF4]">
            DocuVibes OCR + MCP Pipeline
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F8A5F]/20 px-2 py-0.5 font-mono text-[11px] font-medium text-[#6EE7B7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            Azure OAuth
          </span>
          <button
            type="button"
            onClick={triggerScan}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#F3F5F8]/18 bg-[#163152] px-2.5 py-1 font-mono text-[11px] font-medium text-[#F3F5F8] transition-colors hover:border-[#1D5BFF] hover:bg-[#1D5BFF] cursor-pointer"
          >
            <ScanIcon className="h-3.5 w-3.5" />
            <span>Rescan</span>
          </button>
        </div>
      </div>

      <div className="bg-navy-grid p-4 sm:p-5 space-y-4">
        {/* Document Switcher */}
        <div
          role="group"
          aria-label="Sample documents"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {DOC_TABS.map((tab) => {
            const selected = activeDoc === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectDoc(tab.id)}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left font-mono text-xs transition-colors cursor-pointer ${
                  selected
                    ? "border-[#1D5BFF] bg-[#163152] text-[#FFFFFF]"
                    : "border-[#F3F5F8]/12 bg-[#0D213B]/70 text-[#B4C4D8] hover:border-[#F3F5F8]/30 hover:text-[#FFFFFF]"
                }`}
              >
                <span className="truncate">{tab.label}</span>
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] ${
                    selected
                      ? "bg-[#1D5BFF] text-[#FFFFFF]"
                      : "bg-[#0A192F] text-[#8FA4BE]"
                  }`}
                >
                  {HERO_DOCUMENTS[tab.id].tenant}
                </span>
              </button>
            );
          })}
        </div>

        {/* Split Stage: Document Blueprint Scanner + Extracted Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-[0.9fr_1.1fr] gap-3.5">
          {/* Document Schematic with Animated Cobalt Scanline */}
          <div className="relative min-w-0 rounded-xl border border-[#F3F5F8]/14 bg-[#0D213B] p-3.5 overflow-hidden">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F3F5F8]/10 font-mono text-[10px] text-[#9BB0CA]">
              <span>{docSpec.ocrEngine}</span>
              <span className="text-[#6EE7B7] font-semibold">
                {docSpec.confidence}
              </span>
            </div>

            <div className="relative mt-3 space-y-2.5 py-1">
              {docSpec.schematicLines.map((line) => (
                <div key={line.label} className="space-y-1">
                  <div className="font-mono text-[10px] text-[#B4C4D8] truncate">
                    {line.label}
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#163152] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#5B8EFF]/55"
                      style={{ width: `${line.widthPct}%` }}
                    />
                  </div>
                </div>
              ))}

              {/* Animated Cobalt OCR Scanline */}
              <motion.div
                key={`scan-${activeDoc}-${scanCycle}`}
                initial={{ y: 0, opacity: 0.95 }}
                animate={{ y: 112, opacity: [0.95, 1, 0] }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-[#1D5BFF] shadow-[0_0_14px_3px_rgba(29,91,255,0.85)]"
              />
            </div>

            <div className="mt-3 pt-2 border-t border-[#F3F5F8]/10 flex items-center justify-between font-mono text-[10px] text-[#9BB0CA]">
              <span>Stage 1 &amp; 2</span>
              <span className="inline-flex items-center gap-1 text-[#6EE7B7]">
                <CheckIcon className="h-3 w-3" />
                {isScanning ? "Scanning…" : "Indexed"}
              </span>
            </div>
          </div>

          {/* Extracted Metadata Fields */}
          <div className="min-w-0 rounded-xl border border-[#F3F5F8]/14 bg-[#0D213B] p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F3F5F8]/10 font-mono text-[10px] text-[#9BB0CA]">
                <span>Extracted OCR Fields</span>
                <span className="truncate text-[#93B4FF]">{docSpec.tenant}</span>
              </div>

              <dl className="mt-2.5 space-y-2 font-mono text-[11px]">
                {docSpec.extractedFields.map((field) => (
                  <div
                    key={field.key}
                    className="flex items-baseline justify-between gap-2"
                  >
                    <dt className="shrink-0 text-[#8FA4BE]">{field.key}</dt>
                    <dd className="truncate text-right font-medium text-[#F3F5F8]">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-3 pt-2 border-t border-[#F3F5F8]/10 font-mono text-[10px] text-[#8FA4BE] truncate">
              {docSpec.azureBlobPath}
            </div>
          </div>
        </div>

        {/* MCP Server Interactive Tool Runner */}
        <div className="min-w-0 rounded-xl border border-[#F3F5F8]/14 bg-[#071224] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium text-[#C7D4E5]">
              Stage 3: Run MCP Server tool
            </span>
            <span className="font-mono text-[11px] text-[#6EE7B7] tabular-nums">
              {mcpResponse.status} ({mcpResponse.latencyMs}ms)
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {MCP_TOOLS.map((tool) => {
              const pressed = activeTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActiveTool(tool.id)}
                  translate="no"
                  className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    pressed
                      ? "bg-[#1D5BFF] text-[#FFFFFF]"
                      : "border border-[#F3F5F8]/15 bg-[#0D213B] text-[#C7D4E5] hover:border-[#5B8EFF] hover:text-[#FFFFFF]"
                  }`}
                >
                  {tool.label}
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="min-w-0 overflow-x-auto rounded-lg border border-[#F3F5F8]/10 bg-[#0A192F] p-3 font-mono text-[11px] leading-relaxed text-[#D8E3F0]"
          >
            <div className="mb-1.5 text-[#93B4FF]">{`> ${mcpResponse.method}`}</div>
            <pre className="m-0 whitespace-pre">
              {JSON.stringify(mcpResponse.payload, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
