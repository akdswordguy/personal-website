import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { Shield, ArrowLeft, Lock, Eye, Server } from "lucide-react";

export const metadata = {
  title: "Privacy Notice",
  description: "Privacy and data handling principles for the portfolio of D. Aditya Kiran.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#090A0B]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#92969B] hover:text-[#C7FF5E] transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>RETURN TO HOME</span>
        </Link>

        <div className="border-b border-[#292D31] pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#111315] border border-[#292D31] text-[11px] font-mono-tech tracking-widest uppercase text-[#C7FF5E] mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>TRANSPARENCY & ETHICS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F3F2ED] tracking-tight">
            Privacy Policy & Data Notice
          </h1>
          <p className="text-sm text-[#92969B] font-mono-tech mt-2">
            EFFECTIVE DATE: 2026 // MAINTAINED BY D. ADITYA KIRAN
          </p>
        </div>

        <div className="space-y-8 text-[#92969B] font-sans text-sm sm:text-base leading-relaxed">
          <section className="p-6 rounded-xl border border-[#292D31] bg-[#111315] space-y-3">
            <div className="flex items-center gap-2 text-base font-bold text-[#F3F2ED]">
              <Eye className="w-4 h-4 text-[#C7FF5E]" />
              <h2>No Unsolicited Tracking or Profiling</h2>
            </div>
            <p>
              This website does not load cross-site tracking pixels, third-party advertising cookies, or behavioral surveillance trackers. Any telemetry used on this site is limited to performance diagnostics provided by hosting infrastructures (such as Vercel Analytics) to ensure fast page loads and reliable Core Web Vitals.
            </p>
          </section>

          <section className="p-6 rounded-xl border border-[#292D31] bg-[#111315] space-y-3">
            <div className="flex items-center gap-2 text-base font-bold text-[#F3F2ED]">
              <Lock className="w-4 h-4 text-[#C7FF5E]" />
              <h2>Contact Inquiries & Email Communications</h2>
            </div>
            <p>
              When you send an inquiry via the contact form or directly to{" "}
              <span className="text-[#F3F2ED] font-mono-tech">{siteConfig.email}</span>, the information you provide (name, email address, message contents) is used solely to respond to your specific communication. Your information is never sold, leased, or shared with commercial marketers.
            </p>
          </section>

          <section className="p-6 rounded-xl border border-[#292D31] bg-[#111315] space-y-3">
            <div className="flex items-center gap-2 text-base font-bold text-[#F3F2ED]">
              <Server className="w-4 h-4 text-[#C7FF5E]" />
              <h2>KIRA Store Waitlist Registration</h2>
            </div>
            <p>
              Email addresses submitted for the KIRA Store waitlist are retained exclusively for dispatching notifications regarding upcoming studio tool releases, beta test invitations, or open-source software drops. You may opt out or request data removal at any time by emailing{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-[#C7FF5E] underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
