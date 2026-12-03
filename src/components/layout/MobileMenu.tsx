"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { headerCta, primaryNavItems } from "@/data/nav";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const drawerId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const drawerEl = drawerRef.current;
    const focusables = drawerEl
      ? Array.from(
          drawerEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    if (focusables[0]) {
      focusables[0].focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={drawerId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-ink/20 text-ink hover:border-coral-accessible hover:text-coral-accessible transition-colors cursor-pointer"
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Menu className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={drawerId}
            ref={drawerRef}
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[94px] z-50 border-y border-ink/15 bg-surface px-4 py-6 shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {primaryNavItems.map((item) => {
                const isActive = item.href === "/work" && pathname === "/work";
                const resolvedHref =
                  item.href === "/work" && pathname === "/work" ? "#index" : item.href;

                return (
                  <Link
                    key={item.label}
                    href={resolvedHref}
                    onClick={closeMenu}
                    className={cn(
                      "font-mono text-mono-sm uppercase py-4 border-b border-ink/15 transition-colors min-h-[44px] flex items-center",
                      isActive ? "text-coral-accessible" : "text-ink hover:text-coral-accessible"
                    )}
                  >
                    {item.mobilePrefix}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4">
              <a
                href={headerCta.href}
                onClick={closeMenu}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-1 rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-6 py-2 transition-colors duration-180 ease-state-change"
              >
                <span className="font-label text-label-md">{headerCta.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
