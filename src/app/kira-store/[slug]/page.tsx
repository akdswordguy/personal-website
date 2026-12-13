import React from "react";
import Link from "next/link";
import { notFound } from "next/dist/client/components/not-found";
import { products } from "@/data/products";
import EmailSignup from "@/components/store/EmailSignup";
import ZoomableImage from "@/components/store/ZoomableImage";
import {
  ArrowLeft,
  Box,
  Clock,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  Download,
  ExternalLink,
  AlertTriangle,
  Image as ImageIcon,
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

  const isAvailable = product.status === "available";
  const priceLabel =
    product.price === 0 ? "Free" : product.price === null ? "—" : `${product.currency} ${product.price}`;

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
          {/* Visual: real preview image if present, else abstract graphic */}
          <div className="md:col-span-5 rounded-2xl border border-[#292D31] bg-[#090A0B] overflow-hidden flex flex-col items-center justify-center min-h-[340px] relative">
            {product.images && product.images.length > 0 ? (
              <ZoomableImage
                src={product.images[0]}
                alt={`${product.name} preview`}
                className="w-full h-auto object-contain"
              />
            ) : (
              <div className="p-8 flex flex-col items-center justify-center w-full h-full relative">
                <div className="absolute inset-0 tech-grid opacity-25" />
                <div className="relative w-24 h-24 rounded-2xl border-2 border-[#C7FF5E]/40 bg-[#090A0B] flex items-center justify-center shadow-2xl">
                  <Box className="w-12 h-12 text-[#C7FF5E]" />
                </div>
                <div className="mt-6 text-center z-10">
                  <span className="text-xs font-mono-tech text-[#F3F2ED] font-semibold block">
                    {product.name}
                  </span>
                  <span className="text-[10px] font-mono-tech text-[#64686D]">
                    {product.slug.toUpperCase()}
                  </span>
                </div>
              </div>
            )}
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
              <span className="ml-auto text-sm font-mono-tech text-[#C7FF5E] font-bold">
                {priceLabel}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F3F2ED] tracking-tight">
              {product.name}
            </h1>

            <p className="text-base text-[#92969B] leading-relaxed font-sans">
              {product.description}
            </p>

            {/* Status block */}
            <div className="p-4 rounded-xl bg-[#111315] border border-[#292D31] space-y-2 text-xs font-mono-tech">
              <div className="flex justify-between items-center">
                <span className="text-[#64686D]">Status:</span>
                {isAvailable ? (
                  <span className="text-[#C7FF5E] font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Available Now</span>
                  </span>
                ) : (
                  <span className="text-[#C7FF5E] font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>In Development ({product.availability})</span>
                  </span>
                )}
              </div>
              {product.platform && (
                <div className="flex justify-between items-center">
                  <span className="text-[#64686D]">Platform:</span>
                  <span className="text-[#F3F2ED]">{product.platform}</span>
                </div>
              )}
              {product.version && (
                <div className="flex justify-between items-center">
                  <span className="text-[#64686D]">Version:</span>
                  <span className="text-[#F3F2ED]">v{product.version}</span>
                </div>
              )}
              {product.license && (
                <div className="flex justify-between items-center gap-4">
                  <span className="text-[#64686D] shrink-0">License:</span>
                  <span className="text-[#F3F2ED] text-right">{product.license}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            {isAvailable ? (
              <div className="space-y-3">
                {product.downloadUrl && (
                  <a
                    href={product.downloadUrl}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-[#C7FF5E] hover:bg-[#d6ff80] text-[#090A0B] text-sm font-mono-tech font-bold uppercase tracking-wider transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download for Windows</span>
                  </a>
                )}
                {product.links && product.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {product.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#191C1F] hover:bg-[#111315] text-[#F3F2ED] hover:text-[#C7FF5E] text-xs font-mono-tech border border-[#292D31] hover:border-[#C7FF5E] transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{l.label}</span>
                      </a>
                    ))}
                  </div>
                )}
                <div className="p-3 rounded-lg bg-[#090A0B] border border-[#292D31] text-[11px] font-mono-tech text-[#64686D] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C7FF5E] shrink-0" />
                  <span>
                    Free to use. On first launch the app downloads its model once (~1.5&nbsp;GB), then works offline.
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#1a1710] border border-[#C7FF5E]/25 text-[11px] font-mono-tech text-[#b9bcc0] flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#C7FF5E] shrink-0 mt-0.5" />
                  <span>
                    Heads up: the app isn&apos;t code-signed yet, so Windows SmartScreen may show
                    &ldquo;Windows protected your PC&rdquo; or warn of an unknown publisher. It&apos;s safe —
                    click <span className="text-[#F3F2ED]">More info → Run anyway</span>. The full source and
                    model are open if you want to check them first.
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-[#090A0B] border border-[#292D31] text-[11px] font-mono-tech text-[#64686D] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C7FF5E] shrink-0" />
                <span>
                  Honest commerce policy: Checkout is disabled until units are manufactured &amp; code is packaged.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Extra preview images, if any beyond the first */}
        {product.images && product.images.length > 1 && (
          <section className="mb-16">
            <h2 className="text-xl font-bold text-[#F3F2ED] mb-4 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#C7FF5E]" />
              <span>Screenshots</span>
              <span className="text-[11px] font-mono-tech text-[#64686D] font-normal">— click to enlarge</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.images.slice(1).map((src) => (
                <div
                  key={src}
                  className="rounded-xl border border-[#292D31] bg-[#111315] overflow-hidden"
                >
                  <ZoomableImage
                    src={src}
                    alt={`${product.name} screenshot`}
                    className="w-full h-auto"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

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

        {/* Waitlist only for upcoming items */}
        {!isAvailable && (
          <div className="mb-16">
            <EmailSignup />
          </div>
        )}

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
