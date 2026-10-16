"use client";

import React, { useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/store/ProductCard";
import EmailSignup from "@/components/store/EmailSignup";
import { products, storeCategories } from "@/data/products";
import {
  Sparkles,
  ArrowLeft,
  Cpu,
  Layers,
  ShoppingBag,
  Clock,
  Compass,
  Hammer,
  ShieldCheck,
  Code,
} from "lucide-react";

export default function KiraStorePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProducts = products.filter(
    (product) =>
      selectedCategory === "All" || product.category === selectedCategory
  );

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#090A0B] relative">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Breadcrumb & Link back to Portfolio */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#292D31]/80">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#92969B] hover:text-[#C7FF5E] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>RETURN TO ADITYA KIRAN PORTFOLIO</span>
          </Link>

          <div className="flex items-center gap-2 text-[11px] font-mono-tech text-[#C7FF5E]">
            <span className="w-2 h-2 rounded-full bg-[#C7FF5E] animate-ping" />
            <span>KIRA STUDIO LAB // ACTIVE</span>
          </div>
        </div>

        {/* Store Brand Hero */}
        <div className="text-center max-w-4xl mx-auto py-12 sm:py-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#111315] border border-[#292D31] text-xs font-mono-tech tracking-widest text-[#C7FF5E] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>A PRODUCT STUDIO BY ADITYA KIRAN</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black font-mono-tech tracking-tight text-[#F3F2ED] mb-4">
            KIRA<span className="text-[#C7FF5E]">.</span>
          </h1>

          <p className="text-2xl sm:text-3xl font-light text-[#F3F2ED] tracking-tight mb-4">
            Ideas, made tangible.
          </p>

          <p className="text-base sm:text-lg text-[#92969B] max-w-2xl mx-auto leading-relaxed font-sans">
            "KIRA is my space for building and sharing products. A place for experiments, useful tools, and ideas that grow into something real."
          </p>
        </div>

        {/* Initial Empty-Store / Launch State Banner */}
        <div className="my-12 rounded-2xl border border-[#C7FF5E]/30 bg-gradient-to-br from-[#111315] via-[#111315] to-[#191C1F] p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 w-96 h-96 bg-[#C7FF5E]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-widest">
                <Clock className="w-4 h-4" />
                <span>LAUNCH STATUS // BATCH 01</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F3F2ED] tracking-tight">
                THE NEXT THING IS IN THE WORKS.
              </h2>

              <p className="text-base sm:text-lg text-[#92969B] leading-relaxed font-sans">
                New products are being built. KIRA Store will be the home for what comes next — starting with specialized developer consoles, mechanical macro hardware, and production-grade full-stack starter templates.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono-tech text-[#92969B]">
                <span className="flex items-center gap-1.5 bg-[#090A0B] px-2.5 py-1 rounded border border-[#292D31]">
                  <Hammer className="w-3.5 h-3.5 text-[#C7FF5E]" />
                  <span>Prototyping Stage</span>
                </span>
                <span className="flex items-center gap-1.5 bg-[#090A0B] px-2.5 py-1 rounded border border-[#292D31]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C7FF5E]" />
                  <span>No Phantom Checkouts</span>
                </span>
              </div>
            </div>

            {/* Restrained Animated Geometric Studio Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl border border-[#292D31] bg-[#090A0B] flex items-center justify-center p-6 shadow-inner">
                <div className="absolute inset-0 tech-grid opacity-30" />
                {/* Rotating Geometric Wireframe */}
                <div className="relative w-28 h-28 border border-[#C7FF5E]/40 rotate-12 flex items-center justify-center animate-[spin_30s_linear_infinite]">
                  <div className="w-20 h-20 border border-[#F3F2ED]/30 rotate-45 flex items-center justify-center">
                    <div className="w-10 h-10 border border-[#C7FF5E] rounded-full flex items-center justify-center">
                      <span className="font-mono-tech text-xs text-[#C7FF5E] font-bold">K</span>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-2 text-[9px] font-mono-tech text-[#64686D]">
                  LAB_CAD // REV_2.4
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-[#292D31] mb-8">
          <div>
            <span className="text-xs font-mono-tech text-[#C7FF5E] tracking-widest uppercase block">
              // STUDIO INVENTORY BLUEPRINT
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F3F2ED] mt-1">
              Upcoming Studio Releases
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {storeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-sm text-xs font-mono-tech uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? "bg-[#C7FF5E] text-[#090A0B] font-bold"
                    : "bg-[#111315] text-[#92969B] hover:text-[#F3F2ED] border border-[#292D31]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Waitlist / Announcement Signup */}
        <div className="mb-20">
          <EmailSignup />
        </div>

        {/* Future Commerce Readiness Documentation */}
        <div className="rounded-xl border border-[#292D31] bg-[#111315] p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-mono-tech text-[#C7FF5E] uppercase tracking-wider">
            <Code className="w-4 h-4" />
            <span>COMMERCE ARCHITECTURE ROADMAP</span>
          </div>

          <h3 className="text-lg font-bold text-[#F3F2ED] mb-2">
            Built for Real Commerce Evolution
          </h3>

          <p className="text-sm text-[#92969B] leading-relaxed font-sans mb-6">
            The KIRA Store architecture is strictly decoupled from temporary UI mocks. It implements a typed product data layer designed to connect directly to Stripe or Razorpay webhooks, automated inventory ledgers, and transactional notification services without restructuring the client frontend.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono-tech">
            <div className="p-3 rounded bg-[#090A0B] border border-[#292D31]">
              <span className="text-[#C7FF5E] font-bold block mb-1">01. INVENTORY SCHEMA</span>
              <p className="text-[11px] text-[#92969B] font-sans">
                Strongly typed product models with edition numbers, specs, and status states.
              </p>
            </div>
            <div className="p-3 rounded bg-[#090A0B] border border-[#292D31]">
              <span className="text-[#C7FF5E] font-bold block mb-1">02. ZERO FAKE CHECKOUTS</span>
              <p className="text-[11px] text-[#92969B] font-sans">
                Unavailable products cleanly hide purchase actions until payment gateways are connected.
              </p>
            </div>
            <div className="p-3 rounded bg-[#090A0B] border border-[#292D31]">
              <span className="text-[#C7FF5E] font-bold block mb-1">03. STUDIO DISPATCH</span>
              <p className="text-[11px] text-[#92969B] font-sans">
                Client-validated notification registry ready for SendGrid / Postmark transactional API keys.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
