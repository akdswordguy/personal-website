import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import {
  GraduationCap,
  Briefcase,
  Award,
  Terminal,
  Code2,
  Database,
  Shield,
  Download,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export const metadata = {
  title: "About",
  description:
    "Education, engineering internships at Traboda Cyberlabs & Artsy Technologies, ICCCNT 2025 publication, and technical skills of D. Aditya Kiran.",
};

export default function AboutPage() {
  const education = [
    {
      institution: "Amrita Vishwa Vidyapeetham, Kerala",
      degree: "B.Tech in Computer Science and Engineering",
      period: "2023 – Present",
      grade: "CGPA: 8.81 / 10",
      notes: "Focus on systems programming, backend architectures, data structures & algorithms, and machine learning.",
    },
    {
      institution: "CSI Attingal, Kerala",
      degree: "Higher Secondary Education (Class 12)",
      period: "2021 – 2023",
      grade: "Score: 98.75%",
      notes: "State-level distinction with concentration in computer science, physics, chemistry, and mathematics.",
    },
    {
      institution: "Kendriya Vidyalaya, Kerala",
      degree: "Secondary Education (Class 10)",
      period: "2010 – 2020",
      grade: "Score: 94%",
      notes: "CBSE curriculum foundational education.",
    },
  ];

  const internships = [
    {
      company: "Traboda Cyberlabs",
      location: "Kochi, Kerala",
      role: "Web Developer Intern",
      period: "Aug 2025 – Aug 2026",
      contributions: [
        "Conducted extensive backend testing on cybersecurity-focused applications.",
        "Engineered automated test suites and validation flows that improved vulnerability detection by 20%, as documented in official engineering records.",
        "Collaborated with security teams to isolate backend edge cases and harden API endpoints.",
      ],
    },
    {
      company: "Artsy Technologies Pvt. Ltd.",
      location: "Mysore, Karnataka",
      role: "Web Developer Intern",
      period: "Aug 2024 – Oct 2024",
      contributions: [
        "Led a multidisciplinary engineering team of five developers to construct an integrated School ERP system supporting 500+ active users.",
        "Engineered an automated conflict-free timetable generator using constraint algorithms that reduced administrative scheduling time by 95%.",
        "Developed and managed a normalized MongoDB database architecture spanning 15+ collections, ensuring reliable operations for staff and students.",
      ],
    },
  ];

  const skillCategories = [
    {
      title: "Core Languages",
      icon: <Terminal className="w-4 h-4 text-[#C7FF5E]" />,
      skills: ["Python", "Java", "C", "TypeScript", "JavaScript", "SQL"],
    },
    {
      title: "Frameworks & Backend",
      icon: <Code2 className="w-4 h-4 text-[#C7FF5E]" />,
      skills: ["Django", "Next.js", "FastAPI", "GraphQL (Strawberry)", "Node.js / Express", "REST APIs"],
    },
    {
      title: "Databases & Storage",
      icon: <Database className="w-4 h-4 text-[#C7FF5E]" />,
      skills: ["MongoDB (15+ Collections Experience)", "PostgreSQL", "Redis"],
    },
    {
      title: "Systems, Testing & Tools",
      icon: <Shield className="w-4 h-4 text-[#C7FF5E]" />,
      skills: ["Linux / Bash", "Git & GitHub Actions", "Backend Vulnerability Testing", "Pytest", "Docker", "Dask"],
    },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#090A0B]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Bio Header with Portrait */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-[#292D31] pb-14 mb-16">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#111315] border border-[#292D31] text-[11px] font-mono-tech tracking-widest uppercase text-[#C7FF5E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF5E]" />
              <span>ABOUT THE ENGINEER</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-[#F3F2ED] tracking-tight">
              Engineer by training. <br />
              <span className="text-[#C7FF5E]">Builder by instinct.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#92969B] leading-relaxed font-sans pt-2">
              I am an undergraduate Computer Science and Engineering student at{" "}
              <span className="text-[#F3F2ED] font-semibold">Amrita Vishwa Vidyapeetham</span> in Kerala. My technical focus centers on backend engineering, distributed architecture, cybersecurity test automation, and building practical software tools.
            </p>

            <p className="text-sm sm:text-base text-[#92969B] leading-relaxed font-sans">
              Whether defending contest integrity for 2,500+ collegiate teams during ICPC preliminaries or leading an intern cohort to optimize educational timetabling by 95%, I thrive in environments where rigorous system logic translates into measurable outcomes. Under the <span className="text-[#F3F2ED] font-semibold">KIRA</span> studio brand, I also explore independent product experiments.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={siteConfig.resumePath}
                download="D_ADITYA_KIRAN_RESUME.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#C7FF5E] hover:bg-[#b2ee48] text-[#090A0B] font-bold text-xs font-mono-tech uppercase tracking-wider transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Verified Résumé (PDF)</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#111315] hover:bg-[#191C1F] text-[#F3F2ED] text-xs font-mono-tech uppercase tracking-wider border border-[#292D31]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Portrait Treatment */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-56 h-64 rounded-2xl overflow-hidden border border-[#292D31] bg-[#111315] p-2 shadow-2xl">
              <div className="relative w-full h-full rounded-xl overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-500">
                <Image
                  src="/aditya-kiran.png"
                  alt="D. Aditya Kiran"
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-[#090A0B]/90 backdrop-blur-sm p-2 rounded border border-[#292D31] text-[10px] font-mono-tech text-center text-[#92969B]">
                TRIVANDRUM / KERALA · INDIA
              </div>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <section className="mb-20">
          <div className="flex items-center gap-2 mb-2 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
            <Briefcase className="w-4 h-4" />
            <span>[ 01 // PROFESSIONAL INTERNSHIPS ]</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F3F2ED] tracking-tight mb-8">
            Work Experience
          </h2>

          <div className="space-y-8">
            {internships.map((exp, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-xl border border-[#292D31] bg-[#111315] relative overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-[#292D31]/80 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#F3F2ED]">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-[#C7FF5E] mt-0.5">
                      {exp.company}{" "}
                      <span className="text-xs font-normal text-[#92969B]">
                        — {exp.location}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono-tech text-[#92969B] px-2.5 py-1 rounded bg-[#090A0B] border border-[#292D31] self-start sm:self-auto">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {exp.contributions.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#92969B] font-sans">
                      <span className="text-[#C7FF5E] font-mono-tech text-xs mt-1">▸</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education Timeline */}
        <section className="mb-20">
          <div className="flex items-center gap-2 mb-2 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
            <GraduationCap className="w-4 h-4" />
            <span>[ 02 // ACADEMIC RECORD ]</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F3F2ED] tracking-tight mb-8">
            Education
          </h2>

          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-xl border border-[#292D31] bg-[#111315] flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-[#383D43] transition-colors"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#F3F2ED]">
                    {edu.degree}
                  </h3>
                  <div className="text-sm text-[#92969B] mt-0.5">
                    {edu.institution}
                  </div>
                  <p className="text-xs text-[#64686D] mt-1 font-sans">{edu.notes}</p>
                </div>

                <div className="flex sm:flex-col items-start sm:items-end justify-between gap-1 shrink-0 font-mono-tech">
                  <span className="text-xs font-bold text-[#C7FF5E] px-2.5 py-1 rounded bg-[#090A0B] border border-[#292D31]">
                    {edu.grade}
                  </span>
                  <span className="text-xs text-[#92969B]">{edu.period}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research Publication Spotlight */}
        <section className="mb-20">
          <div className="flex items-center gap-2 mb-2 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
            <Award className="w-4 h-4" />
            <span>[ 03 // PEER-REVIEWED RESEARCH ]</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F3F2ED] tracking-tight mb-8">
            Published Research
          </h2>

          <div className="p-8 rounded-2xl border border-[#C7FF5E]/30 bg-gradient-to-br from-[#111315] via-[#111315] to-[#191C1F] relative overflow-hidden">
            <div className="text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-wider mb-2">
              ICCCNT 2025 · IIT INDORE / IEEE EPS / AICTE
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#F3F2ED] mb-3 leading-snug">
              “Facial Expression Recognition Using Multi-Modal Deep Learning with Graph Attention Networks”
            </h3>

            <div className="text-xs font-mono-tech text-[#92969B] mb-4">
              Authors: Vighnesh B., K. Namitha, S. Reshma Sri, and D. Aditya Kiran
            </div>

            <p className="text-sm sm:text-base text-[#92969B] leading-relaxed font-sans mb-6">
              Presented research developing a hybrid deep learning framework combining Convolutional Neural Networks for appearance feature extraction with Graph Attention Networks (GATs) that model facial landmarks as graph structures to significantly improve emotion recognition accuracy across lighting and pose variations.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech">
              <span className="px-2.5 py-1 rounded bg-[#090A0B] border border-[#292D31] text-[#F3F2ED]">
                PyTorch
              </span>
              <span className="px-2.5 py-1 rounded bg-[#090A0B] border border-[#292D31] text-[#F3F2ED]">
                Graph Attention Networks
              </span>
              <span className="px-2.5 py-1 rounded bg-[#090A0B] border border-[#292D31] text-[#F3F2ED]">
                Computer Vision
              </span>
              <span className="px-2.5 py-1 rounded bg-[#090A0B] border border-[#292D31] text-[#C7FF5E]">
                Peer-Reviewed
              </span>
            </div>
          </div>
        </section>

        {/* Categorized Skills */}
        <section>
          <div className="flex items-center gap-2 mb-2 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
            <Code2 className="w-4 h-4" />
            <span>[ 04 // TECHNICAL EXPERTISE ]</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F3F2ED] tracking-tight mb-8">
            Skills & Competencies
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skillCategories.map((cat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-[#292D31] bg-[#111315] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    {cat.icon}
                    <h3 className="text-base font-bold text-[#F3F2ED]">
                      {cat.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-sm bg-[#090A0B] border border-[#292D31] text-xs font-mono-tech text-[#92969B]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#292D31]/60 text-[10px] font-mono-tech text-[#64686D]">
                  VERIFIED IN RESUME & PRODUCTION REPOSITORIES
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
