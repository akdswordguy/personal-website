import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import HeroVisual from "@/components/HeroVisual";
import { ArrowDown, ArrowUpRight, Terminal, Sparkles, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Decorative Tech Coordinates */}
      <div className="absolute inset-0 tech-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#C7FF5E]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & Editorial Presentation */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#111315] border border-[#292D31] text-[11px] font-mono-tech tracking-widest uppercase text-[#C7FF5E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF5E]" />
              <span>COMPUTER SCIENCE · ENGINEERING · BUILDING</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F3F2ED] leading-[1.08]">
              I build systems that solve{" "}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#F3F2ED] via-[#F3F2ED] to-[#C7FF5E]">
                real problems.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-[#92969B] max-w-2xl leading-relaxed font-sans">
              I'm <span className="text-[#F3F2ED] font-semibold">Aditya Kiran</span> — a computer science student and developer interested in backend engineering, full-stack products, and systems that work at scale.
            </p>

            {/* Status Line */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tech text-[#92969B] pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C7FF5E]" />
                <span className="uppercase text-[#F3F2ED] tracking-wider">
                  BASED IN KERALA, INDIA
                </span>
              </div>
              <span className="text-[#292D31]">|</span>
              <div className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#C7FF5E]" />
                <span>AMRITA CSE '27</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#C7FF5E] hover:bg-[#b5f04a] text-[#090A0B] font-bold text-xs font-mono-tech uppercase tracking-wider transition-all duration-200 shadow-lg shadow-[#C7FF5E]/10"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4" />
              </Link>

              <Link
                href="/kira-store"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#111315] hover:bg-[#191C1F] text-[#F3F2ED] hover:text-[#C7FF5E] text-xs font-mono-tech uppercase tracking-wider border border-[#292D31] hover:border-[#C7FF5E]/50 transition-all duration-200"
              >
                <Sparkles className="w-4 h-4 text-[#C7FF5E]" />
                <span>Visit KIRA Store</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Technical Hero Composition */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroVisual />
          </div>
        </div>

        {/* Scroll Cue Indicator */}
        <div className="pt-16 sm:pt-20 flex justify-between items-center text-[11px] font-mono-tech text-[#64686D] border-b border-[#292D31]/60 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF5E]" />
            <span>SCROLL TO EXPLORE ARCHIVE</span>
          </div>
          <div>INDEX: 01 // SELECTED WORK PREVIEW</div>
        </div>
      </div>
    </section>
  );
}
