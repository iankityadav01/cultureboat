"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { headerCta, primaryNavItems } from "@/data/nav";
import { siteContent } from "@/data/site";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isWorkPage = pathname === "/work";

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-ink/15">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 md:py-4 flex items-center justify-between gap-4 md:gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 min-h-[44px]"
          aria-label="Cultre Boat home"
        >
          <span className="font-wordmark text-wordmark text-coral-accessible lowercase">
            {siteContent.wordmarkFirst}
          </span>
          <span className="font-label text-label-sm text-ink uppercase">
            {siteContent.wordmarkSecond}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-12">
          {primaryNavItems.map((item) => {
            const isActive = item.href === "/work" && isWorkPage;
            const resolvedHref = isActive ? "#index" : item.href;

            return (
              <Link
                key={item.label}
                href={resolvedHref}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "font-mono text-mono-sm uppercase transition-colors duration-180 ease-state-change py-1",
                  isActive
                    ? "text-coral-accessible underline decoration-coral-accessible underline-offset-4"
                    : "text-ink hover:text-coral-accessible"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={headerCta.href}
            className="hidden md:inline-flex items-center gap-1 rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-6 py-2 min-h-[44px] transition-colors duration-180 ease-state-change"
          >
            <span className="font-label text-label-md whitespace-nowrap">{headerCta.label}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <MobileMenu />
        </div>
      </div>

      <div className="border-t border-ink/10 bg-surface-elevated/60">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-1 flex items-center justify-between gap-4">
          <span className="font-mono text-mono-sm uppercase text-ink-subtle hidden sm:inline">
            {siteContent.mastheadMetaDesktop}
          </span>
          <span className="font-mono text-mono-sm uppercase text-ink-subtle sm:hidden">
            {siteContent.mastheadMetaMobile}
          </span>

          <span className="font-mono text-mono-sm uppercase text-ink-subtle hidden sm:inline">
            {isWorkPage ? siteContent.workIssueLabelDesktop : siteContent.homeIssueLabel}
          </span>
          <span className="font-mono text-mono-sm uppercase text-ink-subtle sm:hidden">
            {isWorkPage ? siteContent.workIssueLabelMobile : siteContent.homeIssueLabel}
          </span>
        </div>
      </div>
    </header>
  );
}
