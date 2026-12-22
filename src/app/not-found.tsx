import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F3F5F8] text-[#243447] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-[#0A192F]/15 bg-[#FFFFFF] p-8 shadow-sm space-y-5">
        <p className="font-mono text-xs font-semibold text-[#1D5BFF]">404 Not Found</p>
        <h1 className="font-display text-3xl font-bold text-[#0A192F] text-balance">
          This route does not exist.
        </h1>
        <p className="text-sm text-[#5B6B7F] leading-relaxed">
          Check the address or return to Bhupendra Kanyal&apos;s main portfolio page.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-[#0A192F] hover:bg-[#163152] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors"
          >
            Back to portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
