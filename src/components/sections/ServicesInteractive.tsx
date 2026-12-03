"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import type { ServiceDiscipline } from "@/types";
import { cn } from "@/lib/utils";

interface ServicesInteractiveProps {
  disciplines: ServiceDiscipline[];
}

export function ServicesInteractive({ disciplines }: ServicesInteractiveProps) {
  const defaultId = disciplines.find((item) => item.defaultActive)?.id ?? disciplines[0]?.id ?? "";
  const [activeId, setActiveId] = useState<string>(defaultId);
  const [openMobileId, setOpenMobileId] = useState<string | null>(defaultId);

  const activeDiscipline = disciplines.find((item) => item.id === activeId) ?? disciplines[0];

  return (
    <>
      {/* Desktop Editorial Table of Contents with Floating Preview */}
      <div className="hidden md:block relative">
        {activeDiscipline ? (
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 -translate-x-1/4 -top-2 w-48 aspect-[3/4] rounded-xl overflow-hidden shadow-xl border-2 border-surface pointer-events-none z-30 opacity-95 bg-surface-sand"
          >
            <Image
              src={activeDiscipline.previewImage}
              alt=""
              fill
              sizes="192px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="flex flex-col">
          {disciplines.map((item) => {
            const isActive = item.id === activeId;
            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                className={cn(
                  "group border-b border-ink/20 py-6 px-4 flex flex-row items-center justify-between gap-4 transition-colors duration-180 ease-state-change",
                  isActive ? "bg-coral-accessible text-surface" : "hover:bg-coral-accessible/10"
                )}
              >
                <div className="flex items-baseline gap-6">
                  <span
                    className={cn(
                      "font-mono text-mono-sm",
                      isActive ? "text-surface" : "text-ink-subtle"
                    )}
                  >
                    {item.number}
                  </span>
                  <h3
                    className={cn(
                      "font-toc text-toc-lg",
                      isActive ? "italic text-surface" : "text-ink"
                    )}
                  >
                    {item.title}
                  </h3>
                </div>

                <div className="flex items-center gap-6 md:max-w-md justify-between">
                  <p
                    className={cn(
                      "font-body text-body-sm",
                      isActive ? "text-surface" : "text-ink-muted"
                    )}
                  >
                    {item.description}
                  </p>
                  <ArrowUpRight
                    className={cn("w-5 h-5 shrink-0", isActive ? "text-surface" : "text-ink")}
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Mobile Tappable Accordion matching Stitch Mobile */}
      <div className="md:hidden flex flex-col">
        {disciplines.map((item) => {
          const isOpen = openMobileId === item.id;
          const panelId = `service-panel-${item.id}`;
          return (
            <div
              key={item.id}
              className={cn(
                "border-b border-ink/20 transition-colors duration-180 ease-state-change",
                isOpen ? "bg-coral-accessible text-surface" : ""
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenMobileId(isOpen ? null : item.id)}
                className="w-full py-4 px-2 min-h-[48px] flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      "font-mono text-mono-sm",
                      isOpen ? "text-surface" : "text-ink-subtle"
                    )}
                  >
                    {item.number}
                  </span>
                  <h3
                    className={cn(
                      "font-toc text-toc-lg",
                      isOpen ? "italic text-surface" : "text-ink"
                    )}
                  >
                    {item.mobileTitle ?? item.title}
                  </h3>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 shrink-0 text-surface" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-5 h-5 shrink-0 text-ink" aria-hidden="true" />
                )}
              </button>

              {isOpen ? (
                <div id={panelId} className="px-2 pb-6 flex flex-col gap-4">
                  <p className="font-body text-body-sm text-surface">{item.description}</p>
                  <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-surface/30 bg-surface-sand">
                    <Image
                      src={item.previewImage}
                      alt={item.previewAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1 text-surface min-h-[44px]"
                  >
                    <span className="font-label text-label-md underline underline-offset-4">
                      {item.mobileCtaLabel}
                    </span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </>
  );
}
