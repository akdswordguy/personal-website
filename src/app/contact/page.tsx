"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import {
  Mail,
  Phone,
  Download,
  Send,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Terminal,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [mailtoTriggered, setMailtoTriggered] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Please enter your name.";
    if (!formData.email.trim() || !formData.email.includes("@")) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      errs.message = "Please include a message or inquiry details.";
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);

    // Launch mailto client with prefilled subject and body
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
    setMailtoTriggered(true);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#090A0B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#111315] border border-[#292D31] text-[11px] font-mono-tech tracking-widest uppercase text-[#C7FF5E] mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>DISPATCH // INQUIRIES & CONTACT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-[#F3F2ED] tracking-tight mb-4">
            Get in Touch
          </h1>

          <p className="text-base sm:text-lg text-[#92969B] leading-relaxed font-sans">
            Open for software engineering opportunities, high-throughput backend roles, proctoring architectures, or product collaborations. Reach out directly or dispatch a structured message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Channels & Verified Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl border border-[#292D31] bg-[#111315] space-y-5">
              <h2 className="text-sm font-bold font-mono-tech uppercase tracking-wider text-[#C7FF5E] border-b border-[#292D31]/80 pb-3">
                Direct Communication Channels
              </h2>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#090A0B] border border-[#292D31] text-[#C7FF5E]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono-tech text-[#64686D] uppercase block">
                    Official Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm font-mono-tech text-[#F3F2ED] hover:text-[#C7FF5E] transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#090A0B] border border-[#292D31] text-[#C7FF5E]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono-tech text-[#64686D] uppercase block">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-sm font-mono-tech text-[#F3F2ED] hover:text-[#C7FF5E] transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#090A0B] border border-[#292D31] text-[#C7FF5E]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono-tech text-[#64686D] uppercase block">
                    Base Coordinates
                  </span>
                  <span className="text-sm text-[#F3F2ED]">
                    Trivandrum / Amritapuri, Kerala, India
                  </span>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#090A0B] border border-[#292D31] text-[#C7FF5E]">
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono-tech text-[#64686D] uppercase block">
                    LinkedIn Network
                  </span>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-mono-tech text-[#F3F2ED] hover:text-[#C7FF5E] transition-colors inline-flex items-center gap-1"
                  >
                    <span>aditya-kiran-b91a08279</span>
                    <ExternalLink className="w-3 h-3 text-[#64686D]" />
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#090A0B] border border-[#292D31] text-[#C7FF5E]">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono-tech text-[#64686D] uppercase block">
                    GitHub Profile
                  </span>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-mono-tech text-[#F3F2ED] hover:text-[#C7FF5E] transition-colors inline-flex items-center gap-1"
                  >
                    <span>github.com/akdswordguy</span>
                    <ExternalLink className="w-3 h-3 text-[#64686D]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Resume Download Card */}
            <div className="p-6 rounded-xl border border-[#C7FF5E]/30 bg-gradient-to-br from-[#111315] to-[#191C1F]">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-wider mb-2">
                <Download className="w-4 h-4" />
                <span>OFFICIAL CURRICULUM VITAE</span>
              </div>
              <h3 className="text-base font-bold text-[#F3F2ED] mb-2">
                Download Verified Résumé
              </h3>
              <p className="text-xs text-[#92969B] leading-relaxed mb-4 font-sans">
                PDF document verifying education (Amrita CSE 8.81 CGPA), Traboda Cyberlabs & Artsy Technologies internships, and ICCCNT 2025 research publication.
              </p>
              <a
                href={siteConfig.resumePath}
                download="D_ADITYA_KIRAN_RESUME.pdf"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-sm bg-[#C7FF5E] hover:bg-[#b2ee48] text-[#090A0B] font-bold text-xs font-mono-tech uppercase tracking-wider transition-colors shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download D_ADITYA_KIRAN_RESUME.pdf</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl border border-[#292D31] bg-[#111315]">
              <h2 className="text-xl font-bold text-[#F3F2ED] mb-2">
                Send a Message
              </h2>
              <p className="text-xs text-[#92969B] mb-6 font-sans">
                Form submissions prefill your email client via mailto or can be sent directly to{" "}
                <span className="text-[#F3F2ED]">{siteConfig.email}</span>.
              </p>

              {submitted && (
                <div className="mb-6 p-4 rounded-lg bg-[#C7FF5E]/10 border border-[#C7FF5E]/30 text-xs font-mono-tech text-[#F3F2ED] space-y-2">
                  <div className="flex items-center gap-2 text-[#C7FF5E] font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Inquiry Prepared</span>
                  </div>
                  <p className="text-[#92969B] leading-relaxed font-sans">
                    Your native email client was prompted to send this message to {siteConfig.email}. If your client didn't open automatically, you can also copy and send your draft directly.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono-tech text-[#92969B] uppercase mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    placeholder="Aditi Sharma / Alex Mercer"
                    className="w-full px-4 py-2.5 rounded-sm bg-[#090A0B] border border-[#292D31] text-sm text-[#F3F2ED] placeholder-[#64686D] focus:outline-none focus:border-[#C7FF5E] font-mono-tech"
                  />
                  {errors.name && (
                    <span className="text-[11px] text-red-400 font-mono-tech mt-1 block">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono-tech text-[#92969B] uppercase mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: "" });
                    }}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-sm bg-[#090A0B] border border-[#292D31] text-sm text-[#F3F2ED] placeholder-[#64686D] focus:outline-none focus:border-[#C7FF5E] font-mono-tech"
                  />
                  {errors.email && (
                    <span className="text-[11px] text-red-400 font-mono-tech mt-1 block">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono-tech text-[#92969B] uppercase mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Software Engineering / System Consulting / KIRA Drop"
                    className="w-full px-4 py-2.5 rounded-sm bg-[#090A0B] border border-[#292D31] text-sm text-[#F3F2ED] placeholder-[#64686D] focus:outline-none focus:border-[#C7FF5E] font-mono-tech"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-tech text-[#92969B] uppercase mb-1.5">
                    Message Details *
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    placeholder="Share project details, timelines, engineering challenges, or inquiry context..."
                    className="w-full px-4 py-2.5 rounded-sm bg-[#090A0B] border border-[#292D31] text-sm text-[#F3F2ED] placeholder-[#64686D] focus:outline-none focus:border-[#C7FF5E] font-mono-tech resize-none"
                  />
                  {errors.message && (
                    <span className="text-[11px] text-red-400 font-mono-tech mt-1 block">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-sm bg-[#C7FF5E] hover:bg-[#b2ee48] text-[#090A0B] font-bold text-xs font-mono-tech uppercase tracking-wider transition-colors shadow-lg shadow-[#C7FF5E]/10"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Dispatch Message (Via Email Client)</span>
                </button>

                <p className="text-[11px] font-mono-tech text-[#64686D] text-center pt-2">
                  * Honest state: Submissions generate an authenticated mailto session. No silent message dropping.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
