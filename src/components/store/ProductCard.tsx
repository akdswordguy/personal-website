import React from "react";
import Link from "next/link";
import { Product, ProductStatus } from "@/data/products";
import { ArrowUpRight, Clock, CheckCircle2, Box, Sparkles } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const getStatusBadge = (status: ProductStatus) => {
    switch (status) {
      case "available":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech bg-[#C7FF5E]/15 text-[#C7FF5E] border border-[#C7FF5E]/30">
            <CheckCircle2 className="w-3 h-3" />
            Available Now
          </span>
        );
      case "coming-soon":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech bg-[#191C1F] text-[#C7FF5E] border border-[#292D31]">
            <Clock className="w-3 h-3 text-[#C7FF5E]" />
            In Development
          </span>
        );
      case "sold-out":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech bg-[#191C1F] text-[#92969B] border border-[#292D31]">
            Batch Sold Out
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech bg-[#191C1F] text-[#64686D]">
            Archived
          </span>
        );
    }
  };

  return (
    <div className="group relative rounded-xl border border-[#292D31] bg-[#111315] hover:border-[#C7FF5E]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden p-6 sm:p-7 hover:shadow-xl hover:shadow-[#C7FF5E]/5">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono-tech text-[#92969B] uppercase tracking-widest bg-[#191C1F] px-2 py-0.5 rounded-sm border border-[#292D31]">
              {product.category}
            </span>
            {product.edition && (
              <span className="text-[10px] font-mono-tech text-[#64686D]">
                {product.edition}
              </span>
            )}
          </div>
          {getStatusBadge(product.status)}
        </div>

        {/* Visual Abstract Placeholder for Store Product */}
        <div className="relative w-full h-44 rounded-lg bg-[#090A0B] border border-[#292D31]/80 flex flex-col items-center justify-center p-4 mb-5 overflow-hidden group-hover:border-[#C7FF5E]/30 transition-colors">
          <div className="absolute inset-0 tech-grid opacity-20" />
          <div className="relative w-16 h-16 rounded-xl border border-[#C7FF5E]/30 bg-[#111315] flex items-center justify-center group-hover:scale-105 transition-transform">
            <Box className="w-8 h-8 text-[#C7FF5E]" />
          </div>
          <span className="text-[10px] font-mono-tech text-[#64686D] mt-3">
            KIRA SPEC // {product.slug.toUpperCase()}
          </span>
        </div>

        {/* Name & Short Description */}
        <Link href={`/kira-store/${product.slug}`} className="block">
          <h3 className="text-lg font-bold text-[#F3F2ED] group-hover:text-[#C7FF5E] transition-colors mb-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs sm:text-sm text-[#92969B] leading-relaxed line-clamp-2 mb-4">
          {product.shortDescription}
        </p>

        {/* Specs Highlights */}
        <div className="space-y-1.5 pt-3 border-t border-[#292D31]/60 text-[11px] font-mono-tech text-[#92969B]">
          {product.specs.slice(0, 2).map((s, idx) => (
            <div key={idx} className="flex justify-between items-center">
              <span className="text-[#64686D]">{s.label}:</span>
              <span className="text-[#F3F2ED]">{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-5 mt-4 border-t border-[#292D31]/80 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono-tech text-[#64686D] uppercase">
            Phase
          </span>
          <span className="text-xs font-mono-tech text-[#C7FF5E]">
            {product.launchPhase}
          </span>
        </div>

        <Link
          href={`/kira-store/${product.slug}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#191C1F] hover:bg-[#C7FF5E] hover:text-[#090A0B] text-xs font-mono-tech text-[#F3F2ED] border border-[#292D31] hover:border-[#C7FF5E] transition-all"
        >
          <span>View Specs</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
