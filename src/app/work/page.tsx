"use client";

import React, { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { projects, Project } from "@/data/projects";
import { Terminal, Filter, Search, Layers, Cpu, Database, Award, ShieldCheck } from "lucide-react";

const categories = ["All", "Systems", "Backend", "Full-Stack", "Research", "Tools"] as const;

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#090A0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#111315] border border-[#292D31] text-[11px] font-mono-tech tracking-widest uppercase text-[#C7FF5E] mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>ARCHIVE // ENGINEERING CATALOGUE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F3F2ED] tracking-tight mb-4">
            Selected Work & Systems
          </h1>

          <p className="text-base sm:text-lg text-[#92969B] leading-relaxed font-sans">
            A comprehensive archive of backend architectures, high-concurrency proctoring infrastructure, full-stack applications, and research publications. All project claims are strictly backed by verified code repositories and academic proceedings.
          </p>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 border-y border-[#292D31] mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono-tech text-[#64686D] mr-1 hidden sm:inline">
              FILTER:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-sm text-xs font-mono-tech uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? "bg-[#C7FF5E] text-[#090A0B] font-bold shadow-md shadow-[#C7FF5E]/10"
                    : "bg-[#111315] text-[#92969B] hover:text-[#F3F2ED] border border-[#292D31] hover:border-[#383D43]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#64686D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech, stack, or title..."
              className="w-full pl-9 pr-4 py-2 rounded-sm bg-[#111315] border border-[#292D31] text-xs font-mono-tech text-[#F3F2ED] placeholder-[#64686D] focus:outline-none focus:border-[#C7FF5E]"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-[#292D31] rounded-xl bg-[#111315]/40">
            <p className="text-base text-[#92969B] font-mono-tech mb-2">
              No projects found matching the current criteria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="text-xs font-mono-tech text-[#C7FF5E] underline uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Technical Notice Banner */}
        <div className="mt-16 p-6 rounded-xl border border-[#292D31] bg-[#111315] text-xs font-mono-tech text-[#92969B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[#F3F2ED] font-semibold">Repository Integrity Note:</span>
            <p className="text-[11px] text-[#64686D] mt-1 font-sans">
              External links connect strictly to authenticated GitHub repositories and active Vercel deployments. Unverified external URLs are intentionally disabled to guarantee zero 404 links.
            </p>
          </div>
          <span className="shrink-0 px-2.5 py-1 rounded bg-[#090A0B] border border-[#292D31] text-[#C7FF5E]">
            AUDITED 2026
          </span>
        </div>
      </div>
    </div>
  );
}
