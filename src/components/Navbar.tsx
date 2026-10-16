"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { Menu, X, ArrowUpRight, Download, Sparkles } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#090A0B]/90 backdrop-blur-md border-b border-[#292D31]/80 py-3 shadow-lg"
          : "bg-[#090A0B]/50 backdrop-blur-sm border-b border-[#292D31]/40 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF5E]"
          aria-label="Aditya Kiran Homepage"
        >
          <div className="w-9 h-9 rounded-sm bg-[#111315] border border-[#292D31] flex items-center justify-center font-mono-tech text-sm font-semibold tracking-tighter text-[#F3F2ED] group-hover:border-[#C7FF5E] group-hover:text-[#C7FF5E] transition-colors">
            AK<span className="text-[#C7FF5E] animate-pulse">/</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#F3F2ED] group-hover:text-white transition-colors">
              ADITYA KIRAN
            </span>
            <span className="text-[10px] font-mono-tech text-[#92969B] uppercase tracking-wider">
              Studio & Systems
            </span>
          </div>
        </Link>

        {/* Center/Right Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {siteConfig.navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            if (link.isSpecial) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative px-3 py-1.5 rounded-sm text-xs font-mono-tech tracking-wide uppercase flex items-center gap-1.5 transition-all duration-200 border ${
                    isActive
                      ? "bg-[#C7FF5E]/15 text-[#C7FF5E] border-[#C7FF5E]/40"
                      : "bg-[#111315] text-[#F3F2ED] border-[#292D31] hover:border-[#C7FF5E]/60 hover:text-[#C7FF5E]"
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-[#C7FF5E]" />
                  <span>{link.label}</span>
                  <span className="text-[9px] px-1 py-0.2 rounded bg-[#C7FF5E]/20 text-[#C7FF5E]">
                    NEW
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-sm text-xs font-mono-tech tracking-wider uppercase transition-colors duration-150 ${
                  isActive
                    ? "text-[#C7FF5E] bg-[#111315] border border-[#292D31]"
                    : "text-[#92969B] hover:text-[#F3F2ED] hover:bg-[#111315]/50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions (Resume & Availability) */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#111315] border border-[#292D31] text-[11px] font-mono-tech text-[#92969B]">
            <span className="w-2 h-2 rounded-full bg-[#C7FF5E] animate-ping" />
            <span className="text-white">Active</span>
          </div>

          <a
            href={siteConfig.resumePath}
            download="D_ADITYA_KIRAN_RESUME.pdf"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#191C1F] hover:bg-[#202428] text-xs font-mono-tech text-[#F3F2ED] hover:text-[#C7FF5E] border border-[#292D31] hover:border-[#C7FF5E]/40 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF5E]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Résumé</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-sm bg-[#111315] border border-[#292D31] text-[#92969B] hover:text-[#C7FF5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF5E]"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-[#292D31] bg-[#090A0B]/98 backdrop-blur-xl px-4 py-5 animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col gap-2">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-sm text-sm font-mono-tech tracking-wider uppercase border ${
                    isActive
                      ? "bg-[#C7FF5E]/10 text-[#C7FF5E] border-[#C7FF5E]/30"
                      : "text-[#92969B] border-transparent hover:bg-[#111315] hover:text-[#F3F2ED]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {link.isSpecial && (
                      <Sparkles className="w-3.5 h-3.5 text-[#C7FF5E]" />
                    )}
                    {link.label}
                  </span>
                  {link.isSpecial && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#C7FF5E]/20 text-[#C7FF5E]">
                      Studio Store
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#292D31] flex flex-col gap-3">
              <a
                href={siteConfig.resumePath}
                download="D_ADITYA_KIRAN_RESUME.pdf"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-sm bg-[#191C1F] text-xs font-mono-tech text-[#F3F2ED] border border-[#292D31]"
              >
                <Download className="w-4 h-4 text-[#C7FF5E]" />
                Download Verified Résumé (PDF)
              </a>
              <div className="flex items-center justify-center gap-2 text-xs font-mono-tech text-[#92969B]">
                <span className="w-2 h-2 rounded-full bg-[#C7FF5E]" />
                Based in {siteConfig.location}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
