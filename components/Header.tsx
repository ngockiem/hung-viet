"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

export function Header() {
  const pathname = usePathname() || "/";
  const activePage = pathToId[pathname] ?? "home";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const logoHref = activePage === "home" ? "#top" : "/";

  return (
    <>
      <div className="demo-notice" role="note">
        <div className="demo-notice-inner">
          <img className="demo-notice-logo" src="/NK.svg" alt="NK làm web" width={42} height={20} />
          <p>Đây là trang web mẫu — nội dung không có thực và là sản phẩm của <strong>NK làm web</strong>.</p>
        </div>
      </div>
      <header id="site-header" className="sticky top-0 z-50 bg-graphite/95 backdrop-blur border-b border-steel-border-dark">
        <div className="max-w-[1360px] mx-auto px-5 md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
          <Link href={logoHref} className="flex items-center gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-industrial-orange rounded-sm shrink-0">
            <svg width="36" height="28" viewBox="0 0 44 32" fill="none" aria-hidden="true">
              <path d="M2 4H10L8 28H0L2 4Z" fill="#F26A38"></path>
              <path d="M16 4H24L22 28H14L16 4Z" fill="#F26A38"></path>
              <path d="M9 13H17L16 19H8L9 13Z" fill="#F1F0EA"></path>
              <path d="M26 4H34L36 20L42 4H44L37 28H29L26 4Z" fill="#F26A38"></path>
            </svg>
            <div className="flex items-center gap-2.5">
              <span className="font-display font-extrabold text-headline-sm text-warm-ivory tracking-tight leading-none" data-design-text-token="headline-sm">{siteConfig.brandName}</span>
              <span className="w-px h-7 bg-steel-border-dark shrink-0" aria-hidden="true"></span>
              <div className="flex flex-col justify-center font-mono text-[9px] leading-tight tracking-wider text-dark-on-surface-variant uppercase">
                {siteConfig.subTagline.map((line) => <span key={line}>{line}</span>)}
              </div>
            </div>
          </Link>

          <nav aria-label="Điều hướng chính" className="hidden lg:block">
            <ul data-component-id="list-interactive" data-component-type="list" data-component-variant="interactive" className="flex items-center gap-4">
              {siteConfig.navigation.map((item) => {
                const isActive = item.id === activePage;
                const href = isActive ? "#top" : item.href;
                const linkClass = isActive
                  ? "nav-mech-link font-label text-label-lg text-warm-ivory border-b-2 border-industrial-orange pb-1"
                  : "nav-mech-link font-label text-label-lg text-dark-on-surface-variant hover:text-warm-ivory transition-colors duration-state-change pb-1";
                return (
                  <li key={item.id}>
                    <Link href={href} className={linkClass} aria-current={isActive ? "page" : undefined}>
                      <span data-design-text-token="label-lg">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-gutter-md shrink-0">
            <Link href={activePage === "contact" ? "#form-lien-he" : siteConfig.cta.href} data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="btn-gear-solid hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-industrial-orange transition-colors duration-state-change ease-state-change">
              <span data-design-text-token="label-lg">{siteConfig.cta.label}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </Link>

            <button id="mobile-menu-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Mở menu điều hướng" aria-expanded={open} aria-controls="mobile-nav" className={`mech-burger lg:hidden inline-flex items-center justify-center w-10 h-10 bg-graphite-elevated/70 border border-steel-border-dark rounded-sm text-warm-ivory hover:border-industrial-orange hover:bg-graphite-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-industrial-orange transition-colors duration-state-change ${open ? "is-open" : ""}`} onClick={() => setOpen((v) => !v)}>
              <span className="w-5 h-3.5 flex flex-col justify-between items-end" aria-hidden="true">
                <span className="mech-burger-line mech-burger-line-1 block w-5 h-[2px] bg-warm-ivory rounded-none"></span>
                <span className="mech-burger-line mech-burger-line-2 flex items-center gap-1 w-5 h-[2px]">
                  <span className="block w-1.5 h-[2px] bg-industrial-orange"></span>
                  <span className="block flex-1 h-[2px] bg-warm-ivory"></span>
                </span>
                <span className="mech-burger-line mech-burger-line-3 block w-5 h-[2px] bg-warm-ivory rounded-none"></span>
              </span>
            </button>
          </div>
        </div>

        <div id="mobile-nav" className={`mobile-nav-drawer lg:hidden bg-graphite-elevated border-t border-steel-border-dark ${open ? "is-open" : ""}`}>
          <div className="mobile-nav-drawer-inner">
            <nav aria-label="Điều hướng di động" className="px-5 py-gutter-lg">
              <ul className="mobile-nav-list flex flex-col gap-gutter-md">
                {siteConfig.navigation.map((item) => {
                  const isActive = item.id === activePage;
                  const href = isActive ? "#top" : item.href;
                  const linkClass = isActive
                    ? "block py-2 font-label text-label-lg text-dark-primary"
                    : "block py-2 font-label text-label-lg text-warm-ivory hover:text-dark-primary transition-colors";
                  return (
                    <li key={item.id}>
                      <Link href={href} className={linkClass} aria-current={isActive ? "page" : undefined} onClick={() => setOpen(false)}>{item.mobileLabel}</Link>
                    </li>
                  );
                })}
                <li className="pt-2 border-t border-steel-border-dark">
                  <Link href={activePage === "contact" ? "#form-lien-he" : siteConfig.cta.href} className="btn-gear-solid inline-flex w-full items-center justify-center gap-2 px-gutter-lg py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors" onClick={() => setOpen(false)}>
                    <span>{siteConfig.cta.label}</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
