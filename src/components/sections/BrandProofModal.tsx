"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Brand } from "@/types";

interface BrandProofModalProps {
  brand: Brand | null;
  onClose: () => void;
}

const PROOF_PLATES = [
  {
    key: "grid",
    label: "01 · Grid Snapshot",
    fallbackImage: "/images/work-taruna-seth.jpg",
  },
  {
    key: "campaign",
    label: "02 · Campaign Frame",
    fallbackImage: "/images/work-gazal-gupta.jpg",
  },
  {
    key: "social",
    label: "03 · Social Proof",
    fallbackImage: "/images/work-koe-beauty.jpg",
  },
] as const;

export function BrandProofModal({ brand, onClose }: BrandProofModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!brand) return;

    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocused?.focus();
    };
  }, [brand, onClose]);

  return (
    <AnimatePresence>
      {brand ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-noir-navy/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-6 md:p-8"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88dvh] overflow-y-auto rounded-3xl sm:rounded-2xl bg-surface text-ink border border-ink/20 shadow-2xl p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6"
          >
            <div className="sm:hidden w-10 h-1 rounded-full bg-ink/20 mx-auto" aria-hidden="true" />

            <div className="flex items-start justify-between gap-3 border-b border-ink/15 pb-3 sm:pb-4">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-mono text-mono-sm uppercase text-coral-accessible">
                  {CATEGORY_LABELS[brand.category]} · 3 Social Proofs
                </span>
                <h3
                  id="proof-modal-title"
                  className="font-cover text-headline-md sm:text-headline-lg text-ink truncate"
                >
                  {brand.name}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close brand proofs"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-ink/20 text-ink hover:border-coral-accessible hover:text-coral-accessible transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex sm:hidden items-center justify-between font-mono text-mono-sm uppercase text-ink-subtle">
                <span>Campaign Showcase</span>
                <span>Swipe 3 frames →</span>
              </div>

              <div className="flex sm:grid sm:grid-cols-3 gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-1">
                {PROOF_PLATES.map((plate, idx) => {
                  const imgSrc = idx === 0 ? brand.image : plate.fallbackImage;
                  return (
                    <div
                      key={plate.key}
                      className="w-[66%] sm:w-auto shrink-0 snap-start flex flex-col gap-1.5 sm:gap-2"
                    >
                      <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-ink/15 bg-surface-sand">
                        <Image
                          src={imgSrc}
                          alt={`${brand.name} — ${plate.label}`}
                          fill
                          sizes="(max-width: 640px) 66vw, 280px"
                          className="object-cover"
                        />
                      </div>
                      <span className="font-mono text-mono-sm uppercase text-ink-subtle">
                        {plate.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-t border-ink/15 pt-3 sm:pt-4">
              <span className="font-mono text-mono-sm text-ink-subtle">
                Placeholder archive frames — swap with live client campaign shots.
              </span>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                {brand.instagramUrl ? (
                  <a
                    href={brand.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-5 sm:px-6 py-2.5 min-h-[44px] font-label text-label-md transition-colors whitespace-nowrap"
                  >
                    <span>View on Instagram</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : null}
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/25 hover:border-coral-accessible text-ink hover:text-coral-accessible px-5 sm:px-6 py-2.5 min-h-[44px] font-label text-label-md transition-colors whitespace-nowrap"
                >
                  <span>Build a similar story</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
