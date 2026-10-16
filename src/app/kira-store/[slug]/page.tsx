import React from "react";
import Link from "next/link";
import { notFound } from "next/dist/client/components/not-found";
import { products } from "@/data/products";
import EmailSignup from "@/components/store/EmailSignup";
import {
  ArrowLeft,
  Box,
  Clock,
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  CheckCircle2,
} from "lucide-react";

export function generateStaticParams() {
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#090A0B]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link to KIRA Store */}
        <Link
          href="/kira-store"
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#92969B] hover:text-[#C7FF5E] transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO KIRA STORE CATALOGUE</span>
        </Link>

        {/* Product Showcase Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-[#292D31] pb-12 mb-12">
          {/* Abstract Hardware/Software Graphic Illustration */}
          <div className="md:col-span-5 rounded-2xl border border-[#292D31] bg-[#111315] p-8 flex flex-col items-center justify-center min-h-[340px] relative overflow-hidden">
            <div className="absolute inset-0 tech-grid opacity-25" />
            <div className="relative w-24 h-24 rounded-2xl border-2 border-[#C7FF5E]/40 bg-[#090A0B] flex items-center justify-center shadow-2xl">
              <Box className="w-12 h-12 text-[#C7FF5E]" />
            </div>
            <div className="mt-6 text-center z-10">
              <span className="text-xs font-mono-tech text-[#F3F2ED] font-semibold block">
                {product.name}
              </span>
              <span className="text-[10px] font-mono-tech text-[#64686D]">
                STUDIO PROTOTYPE // {product.slug.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Product Details & Status */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono-tech text-[#C7FF5E] bg-[#111315] px-2.5 py-0.5 rounded border border-[#292D31] uppercase">
                {product.category}
              </span>
              {product.edition && (
                <span className="text-xs font-mono-tech text-[#92969B]">
                  {product.edition}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F3F2ED] tracking-tight">
              {product.name}
            </h1>

            <p className="text-base text-[#92969B] leading-relaxed font-sans">
              {product.description}
            </p>

            <div className="p-4 rounded-xl bg-[#111315] border border-[#292D31] space-y-2 text-xs font-mono-tech">
              <div className="flex justify-between items-center">
                <span className="text-[#64686D]">Status:</span>
                <span className="text-[#C7FF5E] font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>In Development ({product.availability})</span>
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#64686D]">Launch Phase:</span>
                <span className="text-[#F3F2ED]">{product.launchPhase}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#64686D]">Release Target:</span>
                <span className="text-[#F3F2ED]">{product.releaseYear}</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#090A0B] border border-[#292D31] text-[11px] font-mono-tech text-[#64686D] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C7FF5E] shrink-0" />
              <span>
                Honest commerce policy: Checkout is disabled until units are manufactured & code is packaged.
              </span>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <section className="mb-16">
          <h2 className="text-xl font-bold text-[#F3F2ED] mb-6 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#C7FF5E]" />
            <span>Technical Specifications</span>
          </h2>

          <div className="rounded-xl border border-[#292D31] bg-[#111315] overflow-hidden">
            <table className="w-full text-left text-xs sm:text-sm font-mono-tech">
              <tbody>
                {product.specs.map((s, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-[#292D31]/60 ${
                      idx % 2 === 0 ? "bg-[#111315]" : "bg-[#090A0B]"
                    }`}
                  >
                    <td className="py-3.5 px-5 text-[#92969B] w-1/3">
                      {s.label}
                    </td>
                    <td className="py-3.5 px-5 text-[#F3F2ED] font-medium">
                      {s.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Waitlist for this specific item */}
        <div className="mb-16">
          <EmailSignup />
        </div>

        {/* Return Button */}
        <div className="text-center">
          <Link
            href="/kira-store"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#111315] hover:bg-[#191C1F] text-[#F3F2ED] hover:text-[#C7FF5E] text-xs font-mono-tech uppercase tracking-wider border border-[#292D31]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to KIRA Storefront</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
