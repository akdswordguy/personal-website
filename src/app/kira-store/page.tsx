"use client";

import React, { useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/store/ProductCard";
import { products, storeCategories } from "@/data/products";
import { Sparkles, ArrowLeft } from "lucide-react";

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
            Free tools, built to be used.
          </p>

          <p className="text-base sm:text-lg text-[#92969B] max-w-2xl mx-auto leading-relaxed font-sans">
            &quot;KIRA is my space for building and sharing things I make — free, open tools for study, research, and everyday use.&quot;
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-[#292D31] mb-8">
          <div>
            <span className="text-xs font-mono-tech text-[#C7FF5E] tracking-widest uppercase block">
              // STUDIO INVENTORY
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F3F2ED] mt-1">
              Available Now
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
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mb-20 rounded-xl border border-[#292D31] bg-[#111315] p-10 text-center">
            <p className="text-sm font-mono-tech text-[#92969B]">
              Nothing in this category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
