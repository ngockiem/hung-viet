"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

const pathToId: Record<string, string> = {
  "/": "home",
  "/about": "about",
  "/capabilities": "capabilities",
  "/products": "products",
  "/materials": "materials",
  "/process": "process",
  "/contact": "contact",
};

export function Footer() {
  const pathname = usePathname() || "/";
  const activePage = pathToId[pathname] ?? "home";
  const homeItem = siteConfig.navigation[0];
  const isHome = activePage === "home";
  const otherItems = [...siteConfig.navigation.slice(1), siteConfig.footerExtra];
  const socialTarget = activePage === "contact" ? "#form-lien-he" : "/contact";

  return (
    <footer className="bg-graphite text-warm-ivory border-t border-steel-border-dark">
      <div className="max-w-[1360px] mx-auto px-5 md:px-page-margin py-8 flex flex-col md:flex-row items-center justify-between gap-gutter-lg border-b border-steel-border-dark">
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1.5">
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <svg width="30" height="22" viewBox="0 0 44 32" fill="none" aria-hidden="true">
              <path d="M2 4H10L8 28H0L2 4Z" fill="#F26A38"></path>
              <path d="M16 4H24L22 28H14L16 4Z" fill="#F26A38"></path>
              <path d="M9 13H17L16 19H8L9 13Z" fill="#F1F0EA"></path>
              <path d="M26 4H34L36 20L42 4H44L37 28H29L26 4Z" fill="#F26A38"></path>
            </svg>
            <span className="font-display font-bold text-headline-sm text-warm-ivory leading-none" data-design-text-token="headline-sm">{siteConfig.brandName}</span>
          </div>
          <span className="font-mono text-[9.5px] sm:text-label-sm tracking-wider text-dark-on-surface-variant whitespace-nowrap" data-design-text-token="label-sm">{siteConfig.tagline}</span>
        </div>

        <nav aria-label="Liên kết chân trang" className="w-full md:w-auto flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center justify-center gap-2.5 text-body-sm">
          <Link href={isHome ? "#top" : homeItem.href} className="w-full md:w-auto inline-flex items-center justify-start gap-2 h-9 px-3.5 rounded-sm bg-graphite-elevated border border-industrial-orange/70 text-warm-ivory hover:bg-industrial-orange hover:text-graphite transition-colors duration-state-change font-label text-label-lg" aria-current={isHome ? "page" : undefined}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">{homeItem.icon}</span>
            <span>{homeItem.label}</span>
          </Link>
          {otherItems.map((item) => {
            const isActive = item.id === activePage;
            const href = isActive ? "#top" : item.href;
            const pillBorder = isActive
              ? "border-industrial-orange text-warm-ivory"
              : "border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory";
            const iconCls = isActive ? "text-dark-primary" : "group-hover:text-dark-primary transition-colors";
            return (
              <Link key={item.id} href={href} aria-label={item.label} aria-current={isActive ? "page" : undefined} className={`footer-nav-pill group w-full md:w-auto inline-flex items-center justify-start h-9 px-3.5 md:px-2.5 rounded-sm bg-graphite-elevated border ${pillBorder} transition-colors duration-state-change`}>
                <span className={`material-symbols-outlined text-title-md ${iconCls} shrink-0`} aria-hidden="true">{item.icon}</span>
                <span className="footer-nav-label"><span className="footer-nav-text font-label text-label-lg">{item.label}</span></span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href={socialTarget} aria-label="Facebook Hưng Việt" className="w-9 h-9 rounded-sm bg-graphite-elevated border border-steel-border-dark flex items-center justify-center text-dark-on-surface-variant hover:text-warm-ivory hover:border-industrial-orange transition-colors"><span className="font-mono text-label-sm">f</span></Link>
          <Link href={socialTarget} aria-label="YouTube Hưng Việt" className="w-9 h-9 rounded-sm bg-graphite-elevated border border-steel-border-dark flex items-center justify-center text-dark-on-surface-variant hover:text-warm-ivory hover:border-industrial-orange transition-colors"><span className="material-symbols-outlined text-body-md" aria-hidden="true">play_arrow</span></Link>
          <Link href={socialTarget} aria-label="LinkedIn Hưng Việt" className="w-9 h-9 rounded-sm bg-graphite-elevated border border-steel-border-dark flex items-center justify-center text-dark-on-surface-variant hover:text-warm-ivory hover:border-industrial-orange transition-colors"><span className="font-mono text-label-sm">in</span></Link>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-5 md:px-page-margin py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-body-sm text-dark-on-surface-variant">
        <p className="text-center sm:text-left">{siteConfig.copyright}</p>
        <div className="flex items-center gap-3">
          <span>{siteConfig.slogan}</span>
          <span className="inline-block w-14 h-2.5 rounded-sm hazard-stripes" aria-hidden="true"></span>
        </div>
      </div>
    </footer>
  );
}
