import React from "react";
import Link from "next/link";
import { Terminal, ArrowLeft, Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090A0B] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg p-8 rounded-2xl border border-[#292D31] bg-[#111315]/80 backdrop-blur-md shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#090A0B] border border-[#292D31] text-[11px] font-mono-tech uppercase text-[#C7FF5E] mb-4">
          <Terminal className="w-3.5 h-3.5" />
          <span>404 // COORDINATE UNRESOLVED</span>
        </div>

        <h1 className="text-6xl sm:text-7xl font-black font-mono-tech text-[#F3F2ED] mb-3">
          404<span className="text-[#C7FF5E]">.</span>
        </h1>

        <p className="text-base text-[#92969B] mb-6 font-sans">
          The requested system route does not exist in the studio directory.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#C7FF5E] hover:bg-[#b2ee48] text-[#090A0B] font-bold text-xs font-mono-tech uppercase tracking-wider transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Studio Home</span>
          </Link>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#191C1F] hover:bg-[#202428] text-[#F3F2ED] text-xs font-mono-tech uppercase tracking-wider border border-[#292D31]"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
