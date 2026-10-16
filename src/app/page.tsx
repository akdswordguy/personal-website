import React from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Shield,
  Layers,
  Award,
  Mail,
  Download,
  Terminal,
  Cpu,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 01. Hero Section */}
      <Hero />

      {/* 02. Typographic Statement */}
      <section className="py-20 border-b border-[#292D31]/80 relative overflow-hidden bg-[#090A0B]">
        <div className="absolute inset-0 tech-dots opacity-20 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#C7FF5E] mb-4 inline-block">
            [ PERSPECTIVE // PHILOSOPHY ]
          </span>
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-[#F3F2ED] leading-snug">
            “From secure exam infrastructure to full-stack applications, I enjoy building software where{" "}
            <span className="text-[#C7FF5E] font-medium">engineering meets real-world impact</span>.”
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-3 text-xs font-mono-tech text-[#92969B]">
            <span>ADITYA KIRAN</span>
            <span className="text-[#292D31]">/</span>
            <span>COMPUTER SCIENCE & SYSTEMS DEVELOPER</span>
          </div>
        </div>
      </section>

      {/* 03. Engineering Credibility Strip */}
      <section className="py-14 border-b border-[#292D31]/80 bg-[#111315]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[#292D31]/60 gap-4">
            <div>
              <span className="text-[11px] font-mono-tech text-[#C7FF5E] tracking-widest uppercase">
                // ENGINEERING CREDIBILITY & TRACK RECORD
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F3F2ED] mt-1">
                Verified System Metrics
              </h2>
            </div>
            <span className="text-xs font-mono-tech text-[#64686D]">
              * DATA SUPPORTED BY VERIFIED REPOSITORIES & ACADEMIC RECORDS
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {siteConfig.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-[#090A0B] border border-[#292D31] flex flex-col justify-between hover:border-[#C7FF5E]/40 transition-colors"
              >
                <div>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono-tech text-[#C7FF5E] tracking-tight block">
                    {metric.value}
                  </span>
                  <span className="text-xs font-semibold text-[#F3F2ED] uppercase tracking-wider block mt-1">
                    {metric.label}
                  </span>
                </div>
                <p className="text-[11px] text-[#92969B] mt-3 leading-relaxed font-sans border-t border-[#292D31]/60 pt-2">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Selected Work Preview */}
      <section id="work" className="py-24 border-b border-[#292D31]/80 relative bg-[#090A0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 pb-6 border-b border-[#292D31]/60">
            <div>
              <div className="flex items-center gap-2 mb-2 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
                <Terminal className="w-3.5 h-3.5" />
                <span>[ 02 // SELECTED WORK ARCHIVE ]</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F2ED] tracking-tight">
                Featured Systems & Applications
              </h2>
            </div>

            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#C7FF5E] hover:underline"
            >
              <span>View Full Project Archive (8 Projects)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Varied Editorial Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featured={idx === 0}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#111315] hover:bg-[#191C1F] text-[#F3F2ED] hover:text-[#C7FF5E] text-xs font-mono-tech uppercase tracking-wider border border-[#292D31] hover:border-[#C7FF5E]/50 transition-all"
            >
              <span>Explore All Engineering Work & Source Repos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 05. KIRA Brand Section */}
      <section className="py-24 border-b border-[#292D31]/80 relative overflow-hidden bg-gradient-to-b from-[#111315] to-[#090A0B]">
        {/* Subtle grid background */}
        <div className="absolute inset-0 tech-grid opacity-15 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-2xl border border-[#292D31] bg-[#111315]/90 p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-[#C7FF5E]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#090A0B] border border-[#292D31] text-[11px] font-mono-tech tracking-widest uppercase text-[#C7FF5E] mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>A SIDE PROJECT WITH A BIGGER VISION</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-[#F3F2ED] tracking-tight leading-tight mb-4">
                Built by me. <span className="text-[#C7FF5E]">Branded KIRA.</span>
              </h2>

              <p className="text-base sm:text-lg text-[#92969B] leading-relaxed mb-8 font-sans">
                "KIRA is where my engineering work meets the products I want to bring into the world. It is my dedicated studio space for developer utilities, tactile hardware experiments, and software tools built with obsessively high standards."
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/kira-store"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#C7FF5E] hover:bg-[#b2ee48] text-[#090A0B] font-bold text-xs font-mono-tech uppercase tracking-wider transition-colors shadow-lg shadow-[#C7FF5E]/10"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Explore KIRA Store ↗</span>
                </Link>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#090A0B] hover:bg-[#191C1F] text-[#F3F2ED] text-xs font-mono-tech uppercase tracking-wider border border-[#292D31] transition-colors"
                >
                  <span>Read Creator Philosophy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Studio Badge on the right */}
            <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 border border-[#292D31] bg-[#090A0B]/80 p-8 rounded-xl text-center backdrop-blur-md">
              <div className="text-4xl font-black font-mono-tech tracking-tighter text-[#F3F2ED] mb-1">
                KIRA<span className="text-[#C7FF5E]">.</span>
              </div>
              <div className="text-[10px] font-mono-tech text-[#92969B] uppercase tracking-widest">
                PRODUCT STUDIO
              </div>
              <div className="mt-4 pt-4 border-t border-[#292D31] text-[10px] font-mono-tech text-[#C7FF5E]">
                STATUS: DROP 01 IN LAB
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. Closing Call to Action */}
      <section className="py-24 relative bg-[#090A0B]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#C7FF5E] mb-3 inline-block">
            // NEXT STEPS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F3F2ED] tracking-tight mb-4">
            Have an interesting problem to solve?
          </h2>
          <p className="text-base sm:text-lg text-[#92969B] max-w-xl mx-auto mb-8 font-sans">
            Whether you are discussing engineering opportunities, collaborative research, or custom system architecture, my inbox is always open.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#C7FF5E] hover:bg-[#b5f04a] text-[#090A0B] font-bold text-xs font-mono-tech uppercase tracking-wider transition-colors shadow-lg shadow-[#C7FF5E]/10"
            >
              <Mail className="w-4 h-4" />
              <span>Get in Touch</span>
            </Link>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#111315] hover:bg-[#191C1F] text-[#F3F2ED] hover:text-[#C7FF5E] text-xs font-mono-tech uppercase tracking-wider border border-[#292D31] hover:border-[#C7FF5E]/40 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#64686D]" />
            </a>

            <a
              href={siteConfig.resumePath}
              download="D_ADITYA_KIRAN_RESUME.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#191C1F] hover:bg-[#202428] text-[#F3F2ED] text-xs font-mono-tech uppercase tracking-wider border border-[#292D31] transition-colors"
            >
              <Download className="w-4 h-4 text-[#C7FF5E]" />
              <span>Download Résumé (PDF)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
