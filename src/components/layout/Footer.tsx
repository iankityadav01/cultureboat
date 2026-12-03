import Link from "next/link";
import { primaryNavItems } from "@/data/nav";
import { siteContent } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-surface text-ink pt-12 md:pt-16 pb-8 border-t border-ink/15 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-6 md:gap-8">
        <div className="text-center select-none" aria-hidden="true">
          <span className="font-cover font-black lowercase outlined-masthead text-cover-xl tracking-tighter block">
            cultre boat
          </span>
        </div>

        <div className="border-t border-ink/15 pt-4 md:pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <nav
            aria-label="Footer navigation"
            className="w-full md:w-auto flex flex-wrap items-center justify-between md:justify-start md:gap-8"
          >
            {primaryNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-mono text-mono-sm uppercase text-ink hover:text-coral-accessible transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex flex-wrap items-center justify-center gap-6">
            {siteContent.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-mono-sm uppercase text-ink hover:text-coral-accessible transition-colors py-1"
              >
                {social.label}
              </a>
            ))}
          </div>

          <span className="font-mono text-mono-sm text-ink-subtle">{siteContent.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
