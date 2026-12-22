"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeftIcon, PrinterIcon } from "@/components/Icons";

export default function ResumePrintToolbar() {
  return (
    <div className="no-print sticky top-0 z-40 border-b border-[#0A192F]/12 bg-[#F3F5F8]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[840px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[#0A192F]/20 bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#0A192F] transition-colors hover:border-[#0A192F]/45 hover:bg-[#E8EDF4]/60"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5 text-[#1D5BFF]" />
          <span>Back to portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D5BFF] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1546CC] cursor-pointer"
        >
          <PrinterIcon className="h-3.5 w-3.5" />
          <span>Print or save PDF</span>
        </button>
      </div>
    </div>
  );
}
