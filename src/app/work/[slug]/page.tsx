import React from "react";
import Link from "next/link";
import { notFound } from "next/dist/client/components/not-found";
import { projects } from "@/data/projects";
import {
  ArrowLeft,
  ExternalLink,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Terminal,
  Activity,
  Calendar,
  User,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";

export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#090A0B]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#92969B] hover:text-[#C7FF5E] transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO WORK ARCHIVE</span>
        </Link>

        {/* Header Header */}
        <div className="border-b border-[#292D31] pb-10 mb-12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech text-[#C7FF5E] mb-3">
            <span className="px-2.5 py-0.5 rounded-sm bg-[#111315] border border-[#292D31] uppercase">
              {project.category}
            </span>
            <span className="text-[#64686D]">·</span>
            <span className="text-[#92969B]">{project.timeline}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-[#F3F2ED] tracking-tight leading-tight mb-4">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#92969B] leading-relaxed font-sans mb-8">
            {project.tagline}
          </p>

          {/* Key Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-[#111315] border border-[#292D31]">
            <div className="flex flex-col">
              <span className="text-[11px] font-mono-tech text-[#64686D] uppercase">
                My Role
              </span>
              <span className="text-sm font-semibold text-[#F3F2ED] mt-0.5">
                {project.role}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] font-mono-tech text-[#64686D] uppercase">
                Contest / Org
              </span>
              <span className="text-sm font-semibold text-[#F3F2ED] mt-0.5">
                {project.category === "Research" ? "ICCCNT 2025 (IIT Indore)" : "Production Project"}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] font-mono-tech text-[#64686D] uppercase">
                Verified Links
              </span>
              <div className="flex items-center gap-3 mt-1">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#C7FF5E] hover:underline"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#C7FF5E] hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
                {!project.repoUrl && !project.liveDemoUrl && (
                  <span className="text-xs font-mono-tech text-[#64686D]">
                    Confidential / Conference Paper
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Banner */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {project.metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#111315] border border-[#292D31] flex flex-col justify-between"
              >
                <span className="text-3xl font-extrabold font-mono-tech text-[#C7FF5E]">
                  {m.value}
                </span>
                <span className="text-xs font-mono-tech text-[#92969B] uppercase tracking-wider mt-2">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Case Study Sections */}
        <div className="space-y-16">
          {/* Problem Statement */}
          <section className="p-8 rounded-2xl bg-[#111315] border border-[#292D31]">
            <div className="flex items-center gap-2 mb-3 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
              <AlertTriangle className="w-4 h-4 text-[#C7FF5E]" />
              <span>01 // THE CHALLENGE & PROBLEM STATEMENT</span>
            </div>
            <h2 className="text-2xl font-bold text-[#F3F2ED] mb-4">
              Context & Core Dilemma
            </h2>
            <p className="text-base text-[#92969B] leading-relaxed font-sans">
              {project.problem}
            </p>
          </section>

          {/* Technical Approach & Architecture */}
          <section className="p-8 rounded-2xl bg-[#111315] border border-[#292D31]">
            <div className="flex items-center gap-2 mb-3 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
              <Layers className="w-4 h-4 text-[#C7FF5E]" />
              <span>02 // TECHNICAL APPROACH & ARCHITECTURE</span>
            </div>
            <h2 className="text-2xl font-bold text-[#F3F2ED] mb-4">
              Engineering Solution
            </h2>
            <p className="text-base text-[#92969B] leading-relaxed font-sans mb-6">
              {project.solution}
            </p>

            {/* Architecture Highlights */}
            <div className="space-y-3 pt-4 border-t border-[#292D31]/80">
              <span className="text-xs font-mono-tech text-[#F3F2ED] uppercase tracking-wider block">
                System Workflow & Components:
              </span>
              <ul className="space-y-2.5">
                {project.architectureDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#92969B]">
                    <span className="text-[#C7FF5E] font-mono-tech text-xs mt-0.5">
                      [{String(idx + 1).padStart(2, "0")}]
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Technologies Used */}
          <section className="p-8 rounded-2xl bg-[#111315] border border-[#292D31]">
            <div className="flex items-center gap-2 mb-3 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
              <Cpu className="w-4 h-4 text-[#C7FF5E]" />
              <span>03 // VERIFIED TECHNOLOGIES</span>
            </div>
            <h2 className="text-2xl font-bold text-[#F3F2ED] mb-4">
              Stack & Implementation
            </h2>
            <div className="flex flex-wrap gap-2 pt-2">
              {project.technologies.map((tech, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-1.5 rounded-sm bg-[#090A0B] border border-[#292D31] text-xs font-mono-tech text-[#F3F2ED]"
                >
                  {tech}
                </div>
              ))}
            </div>
          </section>

          {/* Results & Limitations */}
          <section className="p-8 rounded-2xl bg-[#111315] border border-[#292D31]">
            <div className="flex items-center gap-2 mb-3 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
              <CheckCircle2 className="w-4 h-4 text-[#C7FF5E]" />
              <span>04 // MEASURABLE OUTCOMES</span>
            </div>
            <h2 className="text-2xl font-bold text-[#F3F2ED] mb-4">
              Real-World Results
            </h2>
            <ul className="space-y-3">
              {project.outcomes.map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#92969B]">
                  <CheckCircle2 className="w-4 h-4 text-[#C7FF5E] shrink-0 mt-1" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-16 pt-8 border-t border-[#292D31] flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#C7FF5E] hover:underline uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Projects</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#111315] hover:bg-[#191C1F] text-[#F3F2ED] text-xs font-mono-tech border border-[#292D31] hover:border-[#C7FF5E]/40"
          >
            <span>Inquire About System Architecture</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
