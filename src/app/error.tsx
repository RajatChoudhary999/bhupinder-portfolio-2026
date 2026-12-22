"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#F3F5F8] text-[#243447] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-[#0A192F]/15 bg-[#FFFFFF] p-8 shadow-sm space-y-5">
        <p className="font-mono text-xs font-semibold text-[#1D5BFF]">Render Recovery</p>
        <h1 className="font-display text-3xl font-bold text-[#0A192F] text-balance">
          Something interrupted the page.
        </h1>
        <p className="text-sm text-[#5B6B7F] leading-relaxed">
          Reload the view below to reset client state and continue browsing.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-lg bg-[#1D5BFF] hover:bg-[#1546CC] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
          >
            Reload view
          </button>
        </div>
      </div>
    </div>
  );
}
