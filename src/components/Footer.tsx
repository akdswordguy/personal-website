import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { Mail, ArrowUpRight, Terminal, Shield } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#292D31] bg-[#090A0B] text-[#92969B] text-xs font-mono-tech mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-wider text-[#F3F2ED]">
                ADITYA KIRAN
              </span>
              <span className="text-[#292D31]">/</span>
              <span className="text-xs text-[#C7FF5E] tracking-widest font-bold">
                KIRA STUDIO
              </span>
            </div>
            <p className="text-sm text-[#92969B] max-w-md leading-relaxed font-sans">
              Computer Science & Engineering student at Amrita Vishwa Vidyapeetham.
              Building high-concurrency backend architectures, proctoring systems, cybersecurity testing, and independent software tools.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#64686D] pt-2">
              <Terminal className="w-3.5 h-3.5 text-[#C7FF5E]" />
              <span>Location: Trivandrum / Amritapuri, Kerala, India</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-[#F3F2ED] uppercase tracking-wider mb-1">
              Index
            </span>
            <Link href="/" className="hover:text-[#C7FF5E] transition-colors">
              01 // Home
            </Link>
            <Link href="/work" className="hover:text-[#C7FF5E] transition-colors">
              02 // Selected Work
            </Link>
            <Link href="/about" className="hover:text-[#C7FF5E] transition-colors">
              03 // About & Experience
            </Link>
            <Link
              href="/kira-store"
              className="text-[#F3F2ED] hover:text-[#C7FF5E] transition-colors flex items-center gap-1"
            >
              04 // KIRA Store <ArrowUpRight className="w-3 h-3 text-[#C7FF5E]" />
            </Link>
            <Link href="/contact" className="hover:text-[#C7FF5E] transition-colors">
              05 // Contact & Inquiries
            </Link>
            <Link href="/privacy" className="hover:text-[#C7FF5E] transition-colors">
              06 // Privacy Policy
            </Link>
          </div>

          {/* External Verified Links */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-[#F3F2ED] uppercase tracking-wider mb-1">
              Connect
            </span>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#C7FF5E] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub (akdswordguy)</span>
              <ArrowUpRight className="w-3 h-3 text-[#64686D]" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#C7FF5E] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="w-3 h-3 text-[#64686D]" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 hover:text-[#C7FF5E] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={siteConfig.resumePath}
              download="D_ADITYA_KIRAN_RESUME.pdf"
              className="inline-flex items-center gap-1.5 text-[#C7FF5E] hover:underline pt-2"
            >
              <span>Download Résumé (PDF)</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#292D31]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#64686D]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF5E]" />
            <span>© {currentYear} D. Aditya Kiran. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>SYSTEM STATUS: OPERATIONAL</span>
            <span className="text-[#292D31]">|</span>
            <span>NEXT.JS APP ROUTER</span>
            <span className="text-[#292D31]">|</span>
            <span className="text-[#92969B]">BRANDED KIRA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
