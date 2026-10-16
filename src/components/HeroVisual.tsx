"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Layers, User, Cpu, ShieldCheck, Activity } from "lucide-react";

export default function HeroVisual() {
  const [viewMode, setViewMode] = useState<"blueprint" | "portrait">("blueprint");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      setMousePos({ x, y });
    };

    const node = containerRef.current;
    if (node) {
      node.addEventListener("mousemove", handleMouseMove);
    }
    return () => {
      if (node) {
        node.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[520px] aspect-square mx-auto flex items-center justify-center select-none"
    >
      {/* Outer ambient glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#C7FF5E]/10 via-transparent to-[#111315] blur-3xl pointer-events-none" />

      {/* Frame Container */}
      <div className="relative w-full h-full rounded-2xl border border-[#292D31] bg-[#111315]/80 backdrop-blur-md p-4 flex flex-col justify-between overflow-hidden shadow-2xl">
        {/* Top Telemetry Header */}
        <div className="flex items-center justify-between border-b border-[#292D31] pb-3 z-20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C7FF5E] animate-ping" />
            <span className="text-[11px] font-mono-tech uppercase text-[#F3F2ED] tracking-wider">
              SYS.TELEMETRY // LIVE
            </span>
          </div>

          {/* Toggle View Mode */}
          <div className="flex items-center bg-[#191C1F] p-0.5 rounded-sm border border-[#292D31]">
            <button
              type="button"
              onClick={() => setViewMode("blueprint")}
              className={`flex items-center gap-1 px-2 py-1 rounded-[2px] text-[10px] font-mono-tech transition-colors ${
                viewMode === "blueprint"
                  ? "bg-[#C7FF5E] text-[#090A0B] font-semibold"
                  : "text-[#92969B] hover:text-[#F3F2ED]"
              }`}
            >
              <Cpu className="w-3 h-3" />
              <span>Blueprint</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("portrait")}
              className={`flex items-center gap-1 px-2 py-1 rounded-[2px] text-[10px] font-mono-tech transition-colors ${
                viewMode === "portrait"
                  ? "bg-[#C7FF5E] text-[#090A0B] font-semibold"
                  : "text-[#92969B] hover:text-[#F3F2ED]"
              }`}
            >
              <User className="w-3 h-3" />
              <span>Portrait</span>
            </button>
          </div>
        </div>

        {/* Center Display Area */}
        <div className="relative flex-1 my-3 flex items-center justify-center overflow-hidden rounded-lg bg-[#090A0B] border border-[#292D31]/60">
          {/* Subtle Grid in Background */}
          <div className="absolute inset-0 tech-grid opacity-30" />

          {viewMode === "blueprint" ? (
            /* Interactive Technical Blueprint & Orbital Visual */
            <div
              className="relative w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${-mousePos.y * 0.4}deg) rotateY(${mousePos.x * 0.4}deg)`,
              }}
            >
              {/* Outer Orbit Ring */}
              <div className="absolute w-[280px] h-[280px] rounded-full border border-dashed border-[#292D31] animate-[spin_60s_linear_infinite]" />

              {/* Middle Orbit with Coordinates */}
              <div className="absolute w-[210px] h-[210px] rounded-full border border-[#C7FF5E]/20 flex items-center justify-center animate-[spin_40s_linear_infinite_reverse]">
                <div className="absolute -top-1 w-2 h-2 rounded-full bg-[#C7FF5E]" />
                <div className="absolute -bottom-1 w-2 h-2 rounded-full bg-[#292D31]" />
              </div>

              {/* Inner Diamond / Core Wireframe */}
              <div className="relative w-28 h-28 border border-[#C7FF5E]/50 rotate-45 flex items-center justify-center bg-[#111315]/40 backdrop-blur-sm transition-transform duration-500 hover:rotate-90">
                <div className="w-16 h-16 border border-[#F3F2ED]/30 rotate-45 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-[#C7FF5E]/20 border border-[#C7FF5E] flex items-center justify-center">
                    <span className="text-[9px] font-mono-tech text-[#C7FF5E] font-bold">AK</span>
                  </div>
                </div>
              </div>

              {/* Floating Technical Badges */}
              <div className="absolute top-4 left-4 bg-[#111315]/90 border border-[#292D31] px-2 py-1 rounded text-[10px] font-mono-tech text-[#92969B]">
                CORE: <span className="text-[#C7FF5E]">PYTHON / FASTAPI</span>
              </div>
              <div className="absolute bottom-4 right-4 bg-[#111315]/90 border border-[#292D31] px-2 py-1 rounded text-[10px] font-mono-tech text-[#92969B]">
                ORCHESTRATION: <span className="text-[#F3F2ED]">NEXT.JS / GRAPHQL</span>
              </div>
              <div className="absolute bottom-4 left-4 bg-[#111315]/90 border border-[#292D31] px-2 py-1 rounded text-[10px] font-mono-tech text-[#92969B]">
                INTEGRITY: <span className="text-[#C7FF5E]">ICPC PROTOCOL</span>
              </div>
            </div>
          ) : (
            /* Real Editorial Portrait Display */
            <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
              <div className="relative w-52 h-52 rounded-xl overflow-hidden border-2 border-[#C7FF5E]/40 shadow-xl group">
                <Image
                  src="/aditya-kiran.png"
                  alt="D. Aditya Kiran Portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[10px] font-mono-tech text-[#F3F2ED]">
                  <span className="bg-[#111315]/80 px-1.5 py-0.5 rounded border border-[#292D31]">
                    D. ADITYA KIRAN
                  </span>
                  <span className="text-[#C7FF5E]">AMRITA '27</span>
                </div>
              </div>
              <span className="text-[10px] font-mono-tech text-[#92969B] mt-2">
                VERIFIED STUDENT DEVELOPER & SYSTEM BUILDER
              </span>
            </div>
          )}
        </div>

        {/* Bottom Technical Coordinates Strip */}
        <div className="flex items-center justify-between border-t border-[#292D31] pt-2 text-[10px] font-mono-tech text-[#64686D]">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-[#C7FF5E]" />
            <span>NODE_LATENCY: 12ms</span>
          </div>
          <div>LOC: 8.5241° N, 76.9366° E</div>
          <div className="text-[#C7FF5E]">STABLE BUILD</div>
        </div>
      </div>
    </div>
  );
}
