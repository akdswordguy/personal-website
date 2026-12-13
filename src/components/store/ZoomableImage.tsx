"use client";

import React, { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";

interface ZoomableImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ZoomableImage({ src, alt, className }: ZoomableImageProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    // Lock scroll while the lightbox is open
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge ${alt}`}
        className="group/zoom relative block w-full h-full cursor-zoom-in overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={className} />
        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-[#090A0B]/80 border border-[#292D31] text-[10px] font-mono-tech text-[#C7FF5E] opacity-0 group-hover/zoom:opacity-100 transition-opacity">
          <ZoomIn className="w-3 h-3" />
          Click to enlarge
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] bg-[#090A0B]/95 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#111315] border border-[#292D31] text-xs font-mono-tech text-[#F3F2ED] hover:text-[#C7FF5E] hover:border-[#C7FF5E] transition-colors"
          >
            <X className="w-4 h-4" />
            Close
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-full object-contain rounded-lg border border-[#292D31] shadow-2xl cursor-default"
          />
        </div>
      )}
    </>
  );
}
