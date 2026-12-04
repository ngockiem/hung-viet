import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function CtaBanner() {
  return (
    <section id="lien-he" className="relative bg-industrial-orange text-graphite overflow-hidden">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 px-5 md:px-page-margin py-12 lg:py-14 flex flex-col justify-center gap-gutter-md relative z-10">
          <h2 className="font-display font-extrabold italic text-display-md-mobile md:text-display-md text-graphite uppercase tracking-tight" data-design-text-token="display-md">
            {siteConfig.cta.headline}
          </h2>
          <p className="font-body text-body-md text-graphite font-medium max-w-xl" data-design-text-token="body-md">
            {siteConfig.cta.description}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-gutter-md">
            <Link href={siteConfig.cta.href} data-gear-color="#171C1A" className="btn-gear-solid inline-flex items-center gap-2 px-6 py-3 bg-graphite text-warm-ivory font-label text-label-lg rounded-sm hover:bg-graphite-elevated transition-colors duration-state-change">
              <span data-design-text-token="label-lg">LIÊN HỆ TƯ VẤN</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </Link>
            <span className="font-mono text-label-sm text-graphite font-semibold tabular-nums">HOTLINE: {siteConfig.hotline} · {siteConfig.email}</span>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px]">
          <img src={siteConfig.cta.bannerImage} alt={siteConfig.cta.bannerAlt} className="w-full h-full object-cover clip-diagonal-cta-img" />
        </div>
      </div>
    </section>
  );
}
