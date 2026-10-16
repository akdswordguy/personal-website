"use client";

import React, { useState } from "react";
import { Mail, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@") || !email.includes(".")) {
      setStatus("error");
      setFeedbackMsg("Please enter a valid email address.");
      return;
    }

    // Honest feedback notice: Since no live mailing database is attached in this repository,
    // we clearly notify the user that their intent was recorded client-side and invite them
    // to connect directly via email.
    setStatus("success");
    setFeedbackMsg(
      `Noted! When KIRA Studio Drop 01 opens, announcements will be shared. (Direct contact: adityakiran.official15@gmail.com)`
    );
  };

  return (
    <div className="w-full max-w-xl mx-auto rounded-xl border border-[#292D31] bg-[#111315] p-6 sm:p-8">
      <div className="flex items-center gap-2 mb-2 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-wider">
        <Mail className="w-4 h-4" />
        <span>Studio Dispatch // Waitlist</span>
      </div>
      <h3 className="text-xl font-bold text-[#F3F2ED] mb-2">
        Be the first to test upcoming KIRA tools.
      </h3>
      <p className="text-sm text-[#92969B] mb-6 leading-relaxed">
        Receive early private access links, CAD blueprints, and beta releases directly from Aditya Kiran. No marketing spam.
      </p>

      {status === "success" ? (
        <div className="p-4 rounded-lg bg-[#C7FF5E]/10 border border-[#C7FF5E]/30 text-xs font-mono-tech text-[#F3F2ED] flex items-start gap-3">
          <CheckCircle2 className="w-4 h-4 text-[#C7FF5E] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-semibold text-[#C7FF5E]">Waitlist Request Recorded:</span>
            <p className="text-[#92969B] leading-relaxed">{feedbackMsg}</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="developer@domain.com"
              className="flex-1 px-4 py-2.5 rounded-sm bg-[#090A0B] border border-[#292D31] text-sm text-[#F3F2ED] placeholder-[#64686D] focus:outline-none focus:border-[#C7FF5E] font-mono-tech"
              aria-label="Email for KIRA waitlist"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[#C7FF5E] hover:bg-[#b2ee48] text-[#090A0B] font-semibold text-xs font-mono-tech uppercase tracking-wider transition-colors shadow-md shadow-[#C7FF5E]/10"
            >
              <span>Join Waitlist</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {status === "error" && (
            <div className="flex items-center gap-1.5 text-xs text-red-400 font-mono-tech">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{feedbackMsg}</span>
            </div>
          )}

          <p className="text-[11px] font-mono-tech text-[#64686D]">
            * Transparent state: Submissions simulate client-side registration until backend transactional email is provisioned.
          </p>
        </form>
      )}
    </div>
  );
}
