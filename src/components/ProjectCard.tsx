import React from "react";
import Link from "next/link";
import { Project } from "@/data/projects";
import { ExternalLink, ArrowRight, ShieldCheck, Cpu, Database, Award } from "lucide-react";
import { GithubIcon } from "@/components/icons";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Systems":
        return <Cpu className="w-3.5 h-3.5 text-[#C7FF5E]" />;
      case "Backend":
        return <Database className="w-3.5 h-3.5 text-[#C7FF5E]" />;
      case "Research":
        return <Award className="w-3.5 h-3.5 text-[#C7FF5E]" />;
      default:
        return <ShieldCheck className="w-3.5 h-3.5 text-[#C7FF5E]" />;
    }
  };

  return (
    <div
      className={`group relative rounded-xl border border-[#292D31] bg-[#111315] hover:border-[#C7FF5E]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden p-6 sm:p-8 hover:shadow-xl hover:shadow-[#C7FF5E]/5 ${
        featured ? "lg:col-span-2 bg-gradient-to-br from-[#111315] via-[#111315] to-[#191C1F]" : ""
      }`}
    >
      {/* Background Grid Pattern Accent */}
      <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity" />

      {/* Top Metadata Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-[#292D31]/80">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-sm bg-[#191C1F] border border-[#292D31]">
            {getCategoryIcon(project.category)}
          </span>
          <span className="text-[11px] font-mono-tech tracking-wider uppercase text-[#C7FF5E]">
            {project.category}
          </span>
          <span className="text-xs text-[#64686D]">·</span>
          <span className="text-xs font-mono-tech text-[#92969B]">{project.timeline}</span>
        </div>

        {/* Status / Role Tag */}
        <span className="text-[11px] font-mono-tech text-[#92969B] bg-[#191C1F] px-2.5 py-0.5 rounded-full border border-[#292D31]">
          {project.role}
        </span>
      </div>

      {/* Title & Description */}
      <div className="relative z-10 flex-1 mb-6">
        <Link href={`/work/${project.slug}`} className="block group-hover:text-[#C7FF5E] transition-colors">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F3F2ED] mb-2 group-hover:text-[#C7FF5E] transition-colors">
            {project.title}
          </h3>
        </Link>
        <p className="text-sm sm:text-base text-[#92969B] leading-relaxed line-clamp-3 mb-4">
          {project.summary}
        </p>

        {/* Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-4 p-3 rounded-lg bg-[#090A0B]/60 border border-[#292D31]/60">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-base sm:text-lg font-bold font-mono-tech text-[#F3F2ED]">
                  {m.value}
                </span>
                <span className="text-[10px] font-mono-tech text-[#92969B] uppercase tracking-wider">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.technologies.slice(0, 6).map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono-tech px-2 py-0.5 rounded-sm bg-[#191C1F] text-[#92969B] border border-[#292D31]/80 group-hover:border-[#C7FF5E]/30 transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded-sm bg-[#191C1F] text-[#64686D]">
              +{project.technologies.length - 6} more
            </span>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#292D31]/80">
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-[#F3F2ED] group-hover:text-[#C7FF5E] transition-colors"
        >
          <span>View Case Study</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>

        <div className="flex items-center gap-2">
          {/* Verified Source Repo Link (Only rendered if URL exists) */}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#191C1F] hover:bg-[#202428] text-xs font-mono-tech text-[#F3F2ED] hover:text-[#C7FF5E] border border-[#292D31] hover:border-[#C7FF5E]/40 transition-colors"
              title="Verified GitHub Repository"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Source</span>
            </a>
          )}

          {/* Verified Live Demo Link (Only rendered if URL exists) */}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#C7FF5E]/10 hover:bg-[#C7FF5E]/20 text-xs font-mono-tech text-[#C7FF5E] border border-[#C7FF5E]/30 transition-colors"
              title="Live Deployment"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          )}

          {!project.repoUrl && !project.liveDemoUrl && (
            <span className="text-[10px] font-mono-tech text-[#64686D] px-2 py-0.5 rounded bg-[#191C1F]">
              Internal Case Study
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
