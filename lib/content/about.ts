export const aboutMainHtml = `<main id="top">

    <!-- 1. HERITAGE HERO – 15 NĂM KIẾN TẠO NỀN TẢNG CƠ KHÍ CHÍNH XÁC -->
    <section class="relative bg-graphite overflow-hidden border-b border-steel-border-dark min-h-[540px] lg:min-h-[600px] flex items-center">
      <div class="absolute inset-0 z-0">
        <img src="/assets/imgs/about_hero_hq_building_front.webp" alt="Trụ sở và nhà máy Công ty Cổ phần Công nghiệp Hưng Việt" class="w-full h-full object-cover object-center opacity-20">
        <div class="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/95 to-graphite/70"></div>
        <div class="absolute inset-0 industrial-grid opacity-70"></div>
      </div>

      <!-- Right-Side Full-Height Slanted Architectural Showcase -->
      <div class="hidden lg:block absolute right-0 top-0 bottom-0 left-[49%] z-0 pointer-events-none clip-diagonal-factory-shadow" aria-hidden="true">
        <div class="relative w-full h-full clip-diagonal-factory overflow-hidden bg-graphite-elevated">
          <img src="/assets/imgs/about_hero_hq_building_front.webp" alt="Mặt tiền trụ sở và nhà máy Công ty Cổ phần Công nghiệp Hưng Việt" class="w-full h-full object-cover object-center">
          <div class="absolute inset-0 bg-gradient-to-t from-graphite/75 via-transparent to-graphite/35"></div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 w-full h-full z-10">
            <line x1="22" y1="0" x2="0" y2="100" stroke="#F26A38" stroke-width="0.9" stroke-opacity="0.95"></line>
          </svg>
          <span class="absolute top-24 right-4 w-5 h-5 border-t-2 border-r-2 border-industrial-orange z-10"></span>
          <span class="absolute bottom-4 left-6 w-5 h-5 border-b-2 border-l-2 border-industrial-orange z-10"></span>
        </div>
      </div>

      <!-- Bottom-Left Mechanical Gear Cluster -->
      <div class="pointer-events-none absolute bottom-0 left-0 z-[5] overflow-hidden" aria-hidden="true">
        <svg width="360" height="210" viewBox="0 0 360 210" fill="none" class="opacity-35">
          <g transform="translate(68, 168)">
            <g class="anim-gear-cw">
              <circle cx="0" cy="0" r="88" stroke="#87918A" stroke-width="14" stroke-dasharray="15 9"></circle>
              <circle cx="0" cy="0" r="78" stroke="#87918A" stroke-width="1.6"></circle>
              <circle cx="0" cy="0" r="54" stroke="#F26A38" stroke-width="1.2" stroke-dasharray="6 4"></circle>
              <circle cx="0" cy="0" r="24" stroke="#F1F0EA" stroke-width="1.5"></circle>
              <line x1="-78" y1="0" x2="78" y2="0" stroke="#87918A" stroke-width="1.5"></line>
              <line x1="0" y1="-78" x2="0" y2="78" stroke="#87918A" stroke-width="1.5"></line>
              <circle cx="0" cy="0" r="8" fill="#F26A38"></circle>
            </g>
          </g>
          <g transform="translate(192, 134)">
            <g class="anim-gear-ccw">
              <circle cx="0" cy="0" r="46" stroke="#F26A38" stroke-width="10" stroke-dasharray="10 6"></circle>
              <circle cx="0" cy="0" r="39" stroke="#F26A38" stroke-width="1.4"></circle>
              <circle cx="0" cy="0" r="16" stroke="#F1F0EA" stroke-width="1.2"></circle>
              <line x1="-39" y1="0" x2="39" y2="0" stroke="#87918A" stroke-width="1.2"></line>
              <line x1="0" y1="-39" x2="0" y2="39" stroke="#87918A" stroke-width="1.2"></line>
              <circle cx="0" cy="0" r="5" fill="#F1F0EA"></circle>
            </g>
          </g>
          <g transform="translate(274, 192)">
            <g class="anim-gear-cw">
              <circle cx="0" cy="0" r="38" stroke="#87918A" stroke-width="9" stroke-dasharray="9 6"></circle>
              <circle cx="0" cy="0" r="32" stroke="#87918A" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="13" stroke="#F26A38" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="4" fill="#F26A38"></circle>
            </g>
          </g>
        </svg>
      </div>

      <!-- Bottom-Right Belt-Driven Gear Pair -->
      <div class="pointer-events-none absolute bottom-0 right-0 z-[5] overflow-hidden" aria-hidden="true">
        <svg width="340" height="200" viewBox="0 0 340 200" fill="none" class="opacity-40">
          <path d="M 96 130 L 256 70" stroke="#F26A38" stroke-width="3" stroke-linecap="round"></path>
          <path d="M 96 130 L 256 70" stroke="#F1F0EA" stroke-width="1" stroke-dasharray="6 6"></path>
          <path d="M 110 218 L 280 232" stroke="#F26A38" stroke-width="3" stroke-linecap="round"></path>

          <g transform="translate(104, 174)">
            <g class="anim-gear-cw">
              <circle cx="0" cy="0" r="44" stroke="#87918A" stroke-width="10" stroke-dasharray="10 6"></circle>
              <circle cx="0" cy="0" r="37" stroke="#F26A38" stroke-width="1.5"></circle>
              <circle cx="0" cy="0" r="15" stroke="#F1F0EA" stroke-width="1.3"></circle>
              <line x1="-37" y1="0" x2="37" y2="0" stroke="#87918A" stroke-width="1.2"></line>
              <line x1="0" y1="-37" x2="0" y2="37" stroke="#87918A" stroke-width="1.2"></line>
              <circle cx="0" cy="0" r="5" fill="#F26A38"></circle>
            </g>
          </g>

          <g transform="translate(268, 152)">
            <g class="anim-gear-cw">
              <circle cx="0" cy="0" r="82" stroke="#87918A" stroke-width="14" stroke-dasharray="14 9"></circle>
              <circle cx="0" cy="0" r="72" stroke="#87918A" stroke-width="1.6"></circle>
              <circle cx="0" cy="0" r="50" stroke="#F26A38" stroke-width="1.3" stroke-dasharray="6 4"></circle>
              <circle cx="0" cy="0" r="22" stroke="#F1F0EA" stroke-width="1.5"></circle>
              <line x1="-72" y1="0" x2="72" y2="0" stroke="#87918A" stroke-width="1.5"></line>
              <line x1="0" y1="-72" x2="0" y2="72" stroke="#87918A" stroke-width="1.5"></line>
              <circle cx="0" cy="0" r="7" fill="#F26A38"></circle>
            </g>
          </g>
        </svg>
      </div>

      <!-- Top-Right Founding Year Badge with 40px SVG Chain-Drop Subcard -->
      <div class="hidden sm:flex items-start gap-5 absolute top-6 right-5 md:right-page-margin z-20">
        <div tabindex="0" aria-label="Năm thành lập 2011" class="founding-drop-wrap flex flex-col items-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-industrial-orange rounded-sm">
          <div class="relative z-10 w-[144px] h-9 px-3 bg-graphite/90 border border-steel-border-dark hover:border-industrial-orange rounded-sm flex items-center justify-center gap-2 transition-colors duration-state-change">
            <span class="w-2 h-2 rounded-full bg-industrial-orange" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-warm-ivory tracking-widest tabular-nums" data-design-text-token="label-sm">2011</span>
          </div>

          <div class="founding-chain w-[144px] h-[40px] flex items-stretch justify-between px-5 pointer-events-none" aria-hidden="true">
            <svg width="10" height="40" viewBox="0 0 10 40" fill="none">
              <rect x="2" y="1" width="6" height="10" rx="3" stroke="#87918A" stroke-width="1.6"></rect>
              <line x1="5" y1="8" x2="5" y2="17" stroke="#F26A38" stroke-width="1.6" stroke-linecap="round"></line>
              <rect x="2" y="15" width="6" height="10" rx="3" stroke="#87918A" stroke-width="1.6"></rect>
              <line x1="5" y1="22" x2="5" y2="31" stroke="#F26A38" stroke-width="1.6" stroke-linecap="round"></line>
              <rect x="2" y="29" width="6" height="10" rx="3" stroke="#87918A" stroke-width="1.6"></rect>
            </svg>
            <svg width="10" height="40" viewBox="0 0 10 40" fill="none">
              <rect x="2" y="1" width="6" height="10" rx="3" stroke="#87918A" stroke-width="1.6"></rect>
              <line x1="5" y1="8" x2="5" y2="17" stroke="#F26A38" stroke-width="1.6" stroke-linecap="round"></line>
              <rect x="2" y="15" width="6" height="10" rx="3" stroke="#87918A" stroke-width="1.6"></rect>
              <line x1="5" y1="22" x2="5" y2="31" stroke="#F26A38" stroke-width="1.6" stroke-linecap="round"></line>
              <rect x="2" y="29" width="6" height="10" rx="3" stroke="#87918A" stroke-width="1.6"></rect>
            </svg>
          </div>

          <div class="founding-subcard w-[144px] h-9 px-3 bg-graphite-elevated/95 border border-industrial-orange/80 rounded-sm flex items-center justify-center shadow-lg">
            <span class="font-mono text-label-sm text-dark-primary tracking-wider" data-design-text-token="label-sm">NĂM THÀNH LẬP</span>
          </div>
        </div>
      </div>

      <div class="relative z-10 w-full max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-20">
        <div class="max-w-[660px] flex flex-col gap-gutter-lg">
          <div class="flex items-center gap-2.5">
            <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">
              GIỚI THIỆU // HƯNG VIỆT (EST. 2011)
            </span>
          </div>

          <h1 data-design-text-token="display-lg" class="font-display font-extrabold italic text-display-lg-mobile md:text-display-lg text-warm-ivory uppercase tracking-tight">
            15 NĂM KIẾN TẠO<br>
            <span class="text-industrial-orange">NỀN TẢNG CƠ KHÍ CHÍNH XÁC.</span>
          </h1>

          <p data-design-text-token="body-lg" class="font-body text-body-lg text-warm-ivory/90 max-w-lg text-pretty">
            Khởi đầu từ một xưởng gia công cơ khí tại Hà Nội năm 2011, Hưng Việt đã không ngừng đầu tư công nghệ CNC đa trục, tự động hóa robot và đội ngũ kỹ sư tinh nhuệ để trở thành đối tác sản xuất tin cậy của hàng chục doanh nghiệp công nghiệp lớn.
          </p>

          <div class="flex flex-wrap items-center gap-gutter-md pt-2">
            <a href="#lich-su" class="btn-gear-solid inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-industrial-orange transition-colors duration-state-change">
              <span data-design-text-token="label-lg">XEM CỘT MỐC PHÁT TRIỂN</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_downward</span>
            </a>

            <a href="/contact" data-gear-color="#3E4542" class="btn-gear-outline inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-transparent text-warm-ivory border border-steel-border-dark font-label text-label-lg rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-ivory">
              <span data-design-text-token="label-lg">LIÊN HỆ HỢP TÁC</span>
            </a>
          </div>

          <div class="max-w-[500px] grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 mt-1 border-t border-steel-border-dark/80 bg-graphite/75 backdrop-blur-sm p-3 rounded-sm">
            <div class="sm:border-r sm:border-steel-border-dark sm:pr-3">
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">2011</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Thành lập</div>
            </div>
            <div class="sm:border-r sm:border-steel-border-dark sm:pr-3">
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">5.000 m²</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Nhà máy</div>
            </div>
            <div class="sm:border-r sm:border-steel-border-dark sm:pr-3">
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">120+</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Kỹ sư</div>
            </div>
            <div>
              <div class="font-display font-bold text-headline-sm text-dark-primary tabular-nums leading-tight" data-design-text-token="headline-sm">99.2%</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Chuẩn ISO</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. BẰNG KHEN QUỐC GIA, TRIẾT LÝ & TÂM THƯ SÁNG LẬP (WARM IVORY) -->
    <section class="relative overflow-hidden bg-warm-ivory text-graphite border-b border-steel-border">
      <div class="relative w-full bg-graphite border-b-4 border-industrial-orange overflow-hidden">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-0.5 bg-steel-border-dark">
          <div class="relative h-[240px] sm:h-[300px] lg:h-[380px] bg-graphite overflow-hidden">
            <img src="/assets/imgs/about_hero_award_ceremony.webp" alt="Lãnh đạo Hưng Việt nhận Cúp và Bằng khen Giải thưởng Chất lượng Quốc gia trên sân khấu" class="w-full h-full object-cover object-center">
            <div class="absolute inset-0 bg-gradient-to-t from-graphite/75 via-transparent to-graphite/20 pointer-events-none"></div>
          </div>
          <div class="relative h-[240px] sm:h-[300px] lg:h-[380px] bg-graphite overflow-hidden">
            <img src="/assets/imgs/about_hero_iso_quality_certificates.webp" alt="Hệ thống Bằng khen và Chứng nhận Công nghiệp Hỗ trợ tiêu biểu của Hưng Việt" class="w-full h-full object-cover object-center">
            <div class="absolute inset-0 bg-gradient-to-t from-graphite/60 via-transparent to-graphite/20 pointer-events-none"></div>
          </div>
          <div class="relative h-[240px] sm:h-[300px] lg:h-[380px] bg-graphite overflow-hidden">
            <img src="/assets/imgs/about_hero_industry_trophies.webp" alt="Cúp pha lê, Huy chương và Kỷ niệm chương đối tác Tier-1 tại phòng truyền thống Hưng Việt" class="w-full h-full object-cover object-center">
            <div class="absolute inset-0 bg-gradient-to-t from-graphite/60 via-transparent to-graphite/20 pointer-events-none"></div>
          </div>
        </div>

        <div class="absolute bottom-5 left-5 md:left-page-margin z-20 max-w-[calc(100%-2.5rem)]">
          <div class="relative bg-graphite/95 border-2 border-industrial-orange px-4 py-3 rounded-sm shadow-2xl inline-block">
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 left-1.5" aria-hidden="true"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 right-1.5" aria-hidden="true"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 left-1.5" aria-hidden="true"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 right-1.5" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-dark-primary block" data-design-text-token="label-sm">GIẢI THƯỞNG QUỐC GIA</span>
            <span class="font-body text-body-sm text-warm-ivory font-medium block mt-0.5 sm:whitespace-nowrap">Bằng khen &amp; Huân chương Công nghiệp Hỗ trợ</span>
          </div>
        </div>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-20">
        <div class="flex flex-col items-center text-center gap-6">
          <div class="flex items-center justify-center gap-2.5">
            <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider font-semibold" data-design-text-token="label-sm">TRIẾT LÝ &amp; PHƯƠNG CHÂM SÁNG LẬP</span>
            <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
          </div>

          <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance max-w-3xl" data-design-text-token="display-md">
            Kỷ luật cơ khí. <span class="text-light-primary">Tư duy tự động hóa.</span>
          </h2>

          <p class="font-body text-body-md text-light-on-surface-variant text-pretty max-w-3xl" data-design-text-token="body-md">
            Năng lực sản xuất bền vững của một doanh nghiệp công nghiệp Việt Nam phải được xây dựng từ nền tảng kỷ luật kỹ thuật: làm chủ từ khâu chọn phôi, lập trình CNC đa trục đến đo kiểm 3D khép kín.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-5xl pt-2 text-center">
            <div class="relative bg-graphite text-warm-ivory border border-steel-border-dark p-5 rounded-sm shadow-lg">
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 right-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 right-1.5" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">01 // PRECISION</span>
              <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">± 0.005 mm</h3>
              <p class="font-body text-body-sm text-dark-on-surface-variant text-balance">Dung sai ổn định trên từng lô hàng.</p>
            </div>
            <div class="relative bg-graphite text-warm-ivory border border-steel-border-dark p-5 rounded-sm shadow-lg">
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 right-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 right-1.5" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">02 // AUTOMATION</span>
              <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">24/7 CNC</h3>
              <p class="font-body text-body-sm text-dark-on-surface-variant text-balance">Robot cấp phôi &amp; hàn tự động.</p>
            </div>
            <div class="relative bg-graphite text-warm-ivory border border-steel-border-dark p-5 rounded-sm shadow-lg">
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 right-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 right-1.5" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">03 // PARTNER</span>
              <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">48+ Đối tác</h3>
              <p class="font-body text-body-sm text-dark-on-surface-variant text-balance">Doanh nghiệp FDI &amp; nội địa.</p>
            </div>
          </div>

          <article class="relative w-full max-w-4xl mx-auto bg-white text-graphite border border-steel-border border-t-4 border-t-industrial-orange p-6 sm:p-10 rounded-sm shadow-xl overflow-hidden text-center mt-2">
            <div class="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
              <span class="material-symbols-outlined absolute -top-4 right-8 text-graphite opacity-[0.05] rotate-12" style="font-size: 112px;">precision_manufacturing</span>
              <span class="material-symbols-outlined absolute bottom-2 left-8 text-graphite opacity-[0.05] -rotate-12" style="font-size: 96px;">architecture</span>
              <span class="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-graphite opacity-[0.04]" style="font-size: 140px;">settings</span>
              <span class="material-symbols-outlined absolute bottom-6 right-28 text-graphite opacity-[0.05] rotate-6" style="font-size: 72px;">straighten</span>
              <span class="material-symbols-outlined absolute top-6 left-16 text-graphite opacity-[0.04] -rotate-6" style="font-size: 76px;">engineering</span>
            </div>

            <div class="relative z-10 flex flex-col items-center gap-4">
              <div class="flex flex-wrap items-center justify-center gap-3">
                <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider font-semibold" data-design-text-token="label-sm">TÂM THƯ NGÀY ĐẦU THÀNH LẬP</span>
                <span class="text-steel-border" aria-hidden="true">•</span>
                <span class="font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">HÀ NỘI // 2011</span>
              </div>

              <p class="font-handwriting text-2xl sm:text-3xl leading-snug text-graphite font-semibold">
                “Một micron sai số là một phần uy tín bị đánh mất.”
              </p>

              <p class="font-handwriting text-xl sm:text-[23px] leading-relaxed text-graphite/90 max-w-3xl">
                Từ những ngày đầu dựng xưởng giữa bộn bề máy tiện cơ năm 2011, chúng tôi chỉ giữ một lời hứa giản dị: làm nghề bằng sự tử tế và chuẩn xác tuyệt đối. Phương châm <span class="text-light-primary font-bold">“Chuẩn xác từng chi tiết – Vững bền mọi công trình”</span> sẽ luôn là kim chỉ nam trong từng sản phẩm trao tay đối tác.
              </p>

              <div class="pt-3 flex flex-col items-center">
                <span class="font-handwriting text-3xl sm:text-4xl font-bold text-graphite leading-none -rotate-2">
                  Nguyễn Hưng Việt
                </span>
                <span class="font-mono text-label-sm text-light-on-surface-variant mt-2" data-design-text-token="label-sm">
                  Chủ tịch &amp; Người sáng lập
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. LỊCH SỬ HÌNH THÀNH & PHÁT TRIỂN – 2D INTERLOCKING GEAR-TRAIN TIMELINE (DARK GRAPHITE) -->
    <section id="lich-su" class="relative overflow-hidden bg-graphite text-warm-ivory py-section-mobile lg:py-24 border-b border-steel-border-dark">
      <div class="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div class="absolute inset-0 industrial-grid opacity-60"></div>
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" class="w-full h-full opacity-25" fill="none">
          <path d="M 180 680 L 420 510 L 760 560 L 1140 280" stroke="#F26A38" stroke-width="2" stroke-dasharray="10 6"></path>
          <path d="M 180 680 L 420 510 L 760 560 L 1140 280" stroke="#87918A" stroke-width="10" stroke-opacity="0.18"></path>

          <g transform="translate(180, 680)">
            <g class="anim-gear-cw">
              <circle cx="0" cy="0" r="158" stroke="#87918A" stroke-width="22" stroke-dasharray="22 14"></circle>
              <circle cx="0" cy="0" r="142" stroke="#87918A" stroke-width="2"></circle>
              <circle cx="0" cy="0" r="108" stroke="#F26A38" stroke-width="1.5" stroke-dasharray="8 6"></circle>
              <circle cx="0" cy="0" r="46" stroke="#87918A" stroke-width="2"></circle>
              <line x1="-142" y1="0" x2="142" y2="0" stroke="#87918A" stroke-width="2"></line>
              <line x1="0" y1="-142" x2="0" y2="142" stroke="#87918A" stroke-width="2"></line>
              <line x1="-100" y1="-100" x2="100" y2="100" stroke="#87918A" stroke-width="1.4"></line>
              <line x1="100" y1="-100" x2="-100" y2="100" stroke="#87918A" stroke-width="1.4"></line>
              <circle cx="0" cy="0" r="16" fill="#F26A38" fill-opacity="0.5" stroke="#F1F0EA" stroke-width="1.5"></circle>
            </g>
          </g>

          <g transform="translate(420, 510)">
            <g class="anim-gear-ccw">
              <circle cx="0" cy="0" r="104" stroke="#F26A38" stroke-width="18" stroke-dasharray="18 11"></circle>
              <circle cx="0" cy="0" r="92" stroke="#F26A38" stroke-width="1.5"></circle>
              <circle cx="0" cy="0" r="60" stroke="#87918A" stroke-width="1.5" stroke-dasharray="6 4"></circle>
              <circle cx="0" cy="0" r="24" stroke="#F1F0EA" stroke-width="1.8"></circle>
              <line x1="-92" y1="0" x2="92" y2="0" stroke="#87918A" stroke-width="1.5"></line>
              <line x1="0" y1="-92" x2="0" y2="92" stroke="#87918A" stroke-width="1.5"></line>
            </g>
          </g>

          <g transform="translate(760, 560)">
            <g class="anim-gear-cw-fast">
              <circle cx="0" cy="0" r="128" stroke="#87918A" stroke-width="20" stroke-dasharray="20 12"></circle>
              <circle cx="0" cy="0" r="112" stroke="#87918A" stroke-width="1.8"></circle>
              <circle cx="0" cy="0" r="78" stroke="#F26A38" stroke-width="1.2" stroke-dasharray="10 5"></circle>
              <circle cx="0" cy="-56" r="12" stroke="#F26A38" stroke-width="1.5"></circle>
              <circle cx="48" cy="28" r="12" stroke="#F26A38" stroke-width="1.5"></circle>
              <circle cx="-48" cy="28" r="12" stroke="#F26A38" stroke-width="1.5"></circle>
              <circle cx="0" cy="0" r="26" stroke="#F1F0EA" stroke-width="1.6"></circle>
            </g>
          </g>

          <g transform="translate(1140, 280)">
            <g class="anim-gear-ccw-slow">
              <circle cx="0" cy="0" r="210" stroke="#87918A" stroke-width="26" stroke-dasharray="26 16"></circle>
              <circle cx="0" cy="0" r="192" stroke="#87918A" stroke-width="2"></circle>
              <circle cx="0" cy="0" r="146" stroke="#F26A38" stroke-width="1.5" stroke-dasharray="12 6"></circle>
              <circle cx="0" cy="0" r="72" stroke="#87918A" stroke-width="2"></circle>
              <line x1="-192" y1="0" x2="192" y2="0" stroke="#87918A" stroke-width="2"></line>
              <line x1="0" y1="-192" x2="0" y2="192" stroke="#87918A" stroke-width="2"></line>
              <circle cx="0" cy="0" r="22" fill="#F26A38" fill-opacity="0.4" stroke="#F1F0EA" stroke-width="1.5"></circle>
            </g>
          </g>

          <g transform="translate(1365, 115)">
            <g class="anim-gear-cw">
              <circle cx="0" cy="0" r="96" stroke="#F26A38" stroke-width="16" stroke-dasharray="16 10"></circle>
              <circle cx="0" cy="0" r="84" stroke="#87918A" stroke-width="1.4"></circle>
              <circle cx="0" cy="0" r="32" stroke="#F1F0EA" stroke-width="1.4"></circle>
            </g>
          </g>

          <line x1="80" y1="140" x2="1360" y2="140" stroke="#87918A" stroke-width="0.8" stroke-dasharray="6 6"></line>
          <text x="92" y="132" fill="#87918A" font-family="JetBrains Mono, monospace" font-size="11">SYS // GEAR-TRAIN CHRONOLOGY [2011 — 2026]</text>
        </svg>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-10 lg:mb-12">
          <div class="max-w-2xl flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">LỊCH SỬ HÌNH THÀNH &amp; PHÁT TRIỂN</span>
            </div>

            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-warm-ivory text-balance" data-design-text-token="display-md">
              Hành trình 15 năm kiến tạo &amp; phát triển.
            </h2>

            <p class="font-body text-body-md text-dark-on-surface-variant text-pretty" data-design-text-token="body-md">
              Từ xưởng cơ khí 5 kỹ sư năm 2011 đến tổ hợp doanh nghiệp công nghiệp hỗ trợ 4 chi nhánh — mỗi giai đoạn là một bước trưởng thành về con người, uy tín và quy mô.
            </p>
          </div>

          <div class="hidden sm:flex items-center gap-4 bg-graphite-elevated/90 border border-steel-border-dark px-4 py-2.5 rounded-sm shrink-0">
            <svg width="78" height="44" viewBox="0 0 78 44" fill="none" aria-hidden="true">
              <g transform="translate(22,22)">
                <g id="timeline-gear-a" class="gear-train-dial">
                  <circle cx="0" cy="0" r="16" stroke="#F26A38" stroke-width="5" stroke-dasharray="4 3"></circle>
                  <circle cx="0" cy="0" r="11" stroke="#F1F0EA" stroke-width="1.2"></circle>
                  <line x1="-11" y1="0" x2="11" y2="0" stroke="#F26A38" stroke-width="1.5"></line>
                  <line x1="0" y1="-11" x2="0" y2="11" stroke="#F26A38" stroke-width="1.5"></line>
                  <circle cx="0" cy="0" r="3" fill="#F26A38"></circle>
                </g>
              </g>
              <g transform="translate(53,22)">
                <g id="timeline-gear-b" class="gear-train-counter">
                  <circle cx="0" cy="0" r="13" stroke="#87918A" stroke-width="4" stroke-dasharray="3.5 2.5"></circle>
                  <circle cx="0" cy="0" r="9" stroke="#F1F0EA" stroke-width="1"></circle>
                  <line x1="-9" y1="0" x2="9" y2="0" stroke="#87918A" stroke-width="1.3"></line>
                  <line x1="0" y1="-9" x2="0" y2="9" stroke="#87918A" stroke-width="1.3"></line>
                  <circle cx="0" cy="0" r="2.5" fill="#F1F0EA"></circle>
                </g>
              </g>
            </svg>
            <div>
              <span class="font-mono text-label-sm text-dark-primary block" data-design-text-token="label-sm">DRIVE RATIO // 1:1.25</span>
              <span id="ms-gear-readout" class="font-mono text-label-sm text-warm-ivory tabular-nums">STAGE 01 // 2011 – 2014</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-8 items-start">
          <div class="lg:col-span-5 flex flex-col gap-2.5 relative" role="tablist" aria-label="Các giai đoạn phát triển Hưng Việt">
            <button type="button" role="tab" aria-selected="true" data-year="2011-2014" data-angle="0" data-stage="01" class="ms-btn relative text-left px-4 py-3 bg-graphite-elevated border-2 border-industrial-orange rounded-sm transition-all duration-state-change">
              <div class="flex items-center justify-between gap-2 mb-0.5">
                <span class="font-mono text-label-sm text-dark-primary" data-design-text-token="label-sm">2011 – 2014 // KHỞI NGHIỆP</span>
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">400 – 800 m²</span>
              </div>
              <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Thành lập xưởng &amp; những hợp đồng đầu tiên</span>
            </button>

            <button type="button" role="tab" aria-selected="false" data-year="2015-2016" data-angle="52" data-stage="02" class="ms-btn relative text-left px-4 py-3 bg-graphite-elevated/75 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
              <div class="flex items-center justify-between gap-2 mb-0.5">
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">2015 – 2016 // MỞ RỘNG</span>
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">1.500 m²</span>
              </div>
              <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Đón tiếp đối tác Nhật &amp; khánh thành nhà máy</span>
            </button>

            <button type="button" role="tab" aria-selected="false" data-year="2017-2018" data-angle="104" data-stage="03" class="ms-btn relative text-left px-4 py-3 bg-graphite-elevated/75 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
              <div class="flex items-center justify-between gap-2 mb-0.5">
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">2017 – 2018 // CHUẨN HÓA</span>
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">2.200 m²</span>
              </div>
              <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Đạt chuẩn ISO &amp; gia nhập chuỗi cung ứng FDI</span>
            </button>

            <button type="button" role="tab" aria-selected="false" data-year="2019-2020" data-angle="156" data-stage="04" class="ms-btn relative text-left px-4 py-3 bg-graphite-elevated/75 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
              <div class="flex items-center justify-between gap-2 mb-0.5">
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">2019 – 2020 // CHUYỂN ĐỔI</span>
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">3.000 m²</span>
              </div>
              <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Mở chi nhánh Bắc Ninh &amp; giữ vững chuỗi cung</span>
            </button>

            <button type="button" role="tab" aria-selected="false" data-year="2021-2022" data-angle="208" data-stage="05" class="ms-btn relative text-left px-4 py-3 bg-graphite-elevated/75 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
              <div class="flex items-center justify-between gap-2 mb-0.5">
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">2021 – 2022 // PHỦ SÓNG</span>
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">3.800 m²</span>
              </div>
              <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Mở rộng chi nhánh Đà Nẵng &amp; TP. Hồ Chí Minh</span>
            </button>

            <button type="button" role="tab" aria-selected="false" data-year="2023-2024" data-angle="260" data-stage="06" class="ms-btn relative text-left px-4 py-3 bg-graphite-elevated/75 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
              <div class="flex items-center justify-between gap-2 mb-0.5">
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">2023 – 2024 // BỨT PHÁ</span>
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">5.000 m²</span>
              </div>
              <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Khánh thành tổ hợp 5.000 m² &amp; giải thưởng</span>
            </button>

            <button type="button" role="tab" aria-selected="false" data-year="2025-nay" data-angle="312" data-stage="07" class="ms-btn relative text-left px-4 py-3 bg-graphite-elevated/75 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
              <div class="flex items-center justify-between gap-2 mb-0.5">
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">2025 – NAY // VƯƠN TẦM</span>
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">4 CHI NHÁNH</span>
              </div>
              <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Xuất khẩu trực tiếp &amp; phát triển bền vững</span>
            </button>
          </div>

          <div class="lg:col-span-7">
            <div id="ms-stage-card" class="bg-graphite-elevated border-2 border-steel-border-dark clip-chamfer-stage overflow-hidden shadow-2xl">
              <div class="relative aspect-[16/10] overflow-hidden bg-graphite">
                <img id="ms-img" src="/assets/imgs/2011_ch1_five_founding_engineers.webp" alt="Xưởng cơ khí Hưng Việt những ngày đầu thành lập năm 2011 cùng 5 kỹ sư nòng cốt" class="w-full h-full object-cover transition-transform duration-700 ease-out" style="opacity: 1; transform: scale(1);">
                <img id="ms-img-out" src="/assets/imgs/2011_ch1_five_founding_engineers.webp" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 w-full h-full object-cover z-10 opacity-0" style="transition: transform 1150ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1050ms cubic-bezier(0.22, 1, 0.36, 1); opacity: 0; transform: scale(1.18);">

                <div id="ms-shutter-wrap" class="ms-shutter-wrap" aria-hidden="true">
                  <div class="ms-shutter-half ms-shutter-top"></div>
                  <div class="ms-shutter-half ms-shutter-bottom"></div>
                </div>

                <span class="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-industrial-orange/80 z-30" aria-hidden="true"></span>
                <span class="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-industrial-orange z-30" aria-hidden="true"></span>
                <span class="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-industrial-orange z-30" aria-hidden="true"></span>

                <div class="absolute top-4 left-7 z-30 flex items-center gap-2 px-3 py-1.5 bg-graphite/95 border border-steel-border-dark rounded-sm">
                  <span class="w-2 h-2 rounded-full bg-industrial-orange" aria-hidden="true"></span>
                  <span id="ms-code" class="font-mono text-label-sm text-warm-ivory" data-design-text-token="label-sm">GIAI ĐOẠN 01 // 2011 – 2014</span>
                </div>

                <div class="absolute bottom-4 left-7 z-30 flex items-center gap-2">
                  <button id="ms-slide-prev" type="button" aria-label="Slide trước" class="w-9 h-9 bg-graphite/95 border border-steel-border-dark hover:border-industrial-orange text-warm-ivory hover:text-dark-primary rounded-sm flex items-center justify-center transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-industrial-orange">
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">chevron_left</span>
                  </button>
                  <button id="ms-slide-next" type="button" aria-label="Slide tiếp theo" class="w-9 h-9 bg-graphite/95 border border-steel-border-dark hover:border-industrial-orange text-warm-ivory hover:text-dark-primary rounded-sm flex items-center justify-center transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-industrial-orange">
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
                  </button>
                  <div class="px-2.5 h-9 bg-graphite/95 border border-steel-border-dark rounded-sm flex items-center gap-2">
                    <span id="ms-slide-counter" class="font-mono text-label-sm text-warm-ivory tabular-nums" data-design-text-token="label-sm">01 / 03</span>
                    <div id="ms-slide-dots" class="flex items-center gap-1.5" aria-hidden="true">
                      <span class="w-4 h-1.5 bg-industrial-orange rounded-full transition-all"></span>
                      <span class="w-1.5 h-1.5 bg-steel-gray/60 rounded-full transition-all"></span>
                      <span class="w-1.5 h-1.5 bg-steel-gray/60 rounded-full transition-all"></span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="p-6 border-t border-steel-border-dark flex flex-col gap-5">
                <div>
                  <span id="ms-slide-tag" class="font-mono text-label-sm text-dark-primary uppercase tracking-wider block mb-1" data-design-text-token="label-sm">CHƯƠNG 01 // KHỞI NGHIỆP NĂM 2011</span>
                  <h3 id="ms-title" class="font-headline font-bold text-headline-md text-warm-ivory mb-2">Thành lập xưởng cơ khí với 5 kỹ sư giàu kinh nghiệm</h3>
                  <p id="ms-desc" class="font-body text-body-md text-dark-on-surface-variant" data-design-text-token="body-md">Khởi đầu từ một xưởng gia công cơ khí 400 m² tại Hà Nội cùng 5 kỹ sư tâm huyết, đặt những viên gạch đầu tiên xây dựng thương hiệu Hưng Việt.</p>
                </div>

                <div class="pt-4 border-t border-steel-border-dark grid grid-cols-3 gap-4">
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block mb-1" data-design-text-token="label-sm">QUY MÔ</span>
                    <span id="ms-area" class="font-mono text-mono-md text-warm-ivory font-semibold tabular-nums block">400 – 800 m²</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block mb-1" data-design-text-token="label-sm">NHÂN SỰ</span>
                    <span id="ms-staff" class="font-mono text-mono-md text-dark-primary font-semibold tabular-nums block">5 → 18 Kỹ sư</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block mb-1" data-design-text-token="label-sm">TRỌNG TÂM</span>
                    <span id="ms-focus" class="font-body text-body-sm text-warm-ivory font-medium block">Khởi nghiệp &amp; Hợp đồng đầu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. CHỨNG NHẬN & NĂNG LỰC KIỂM ĐỊNH (WARM IVORY) -->
    <section class="relative overflow-hidden bg-warm-ivory text-graphite py-section-mobile lg:py-24 border-b border-steel-border">
      <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div class="absolute inset-0 industrial-grid opacity-55"></div>
        <svg viewBox="0 0 1440 540" class="w-full h-full object-cover opacity-20" preserveAspectRatio="xMidYMid slice" fill="none">
          <g transform="translate(260, 290) rotate(-5)">
            <rect x="-200" y="-130" width="400" height="260" stroke="#87918A" stroke-width="1" stroke-dasharray="6 4"></rect>
            <circle cx="0" cy="0" r="92" stroke="#87918A" stroke-width="1.3"></circle>
            <circle cx="0" cy="0" r="58" stroke="#F26A38" stroke-width="1" stroke-dasharray="5 4"></circle>
            <text x="-180" y="-108" fill="#87918A" font-family="JetBrains Mono, monospace" font-size="10">ISO-9001 // QC-LAB</text>
          </g>
          <g transform="translate(1140, 220) rotate(4)">
            <rect x="-220" y="-120" width="440" height="240" stroke="#87918A" stroke-width="1"></rect>
            <line x1="-180" y1="0" x2="180" y2="0" stroke="#F26A38" stroke-width="0.9" stroke-dasharray="8 4"></line>
            <circle cx="80" cy="0" r="74" stroke="#87918A" stroke-width="1.2"></circle>
            <text x="-200" y="-98" fill="#87918A" font-family="JetBrains Mono, monospace" font-size="10">CMM-3D // TOL ±0.005 MM</text>
          </g>
        </svg>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10">
          <div>
            <div class="flex items-center gap-2.5 mb-3">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider font-semibold" data-design-text-token="label-sm">CHỨNG NHẬN &amp; KIỂM ĐỊNH</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite" data-design-text-token="display-md">
              Cam kết chất lượng chuẩn quốc tế.
            </h2>
          </div>
          <span class="font-mono text-label-sm bg-graphite text-warm-ivory px-4 py-2 rounded-sm border-l-4 border-industrial-orange" data-design-text-token="label-sm">100% QC TRACEABILITY</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <article class="relative bg-graphite text-warm-ivory border border-steel-border-dark clip-chamfer-sm p-5 shadow-xl flex flex-col gap-3">
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-2 left-2" aria-hidden="true"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-2 right-2" aria-hidden="true"></span>
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-dark-primary text-headline-sm" aria-hidden="true">verified</span>
              <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">STD // 01</span>
            </div>
            <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">ISO 9001:2015</h3>
            <p class="font-body text-body-sm text-dark-on-surface-variant pb-2">Hệ thống quản lý chất lượng đồng bộ từ đầu vào phôi liệu đến xuất xưởng.</p>
          </article>

          <article class="relative bg-graphite text-warm-ivory border border-steel-border-dark clip-chamfer-sm p-5 shadow-xl flex flex-col gap-3">
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-2 left-2" aria-hidden="true"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-2 right-2" aria-hidden="true"></span>
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-dark-primary text-headline-sm" aria-hidden="true">straighten</span>
              <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">STD // 02</span>
            </div>
            <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Đo kiểm CMM 3D</h3>
            <p class="font-body text-body-sm text-dark-on-surface-variant pb-2">Phòng đo lường kiểm soát nhiệt độ tiêu chuẩn, độ chính xác ±0.005 mm.</p>
          </article>

          <article class="relative bg-graphite text-warm-ivory border border-steel-border-dark clip-chamfer-sm p-5 shadow-xl flex flex-col gap-3">
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-2 left-2" aria-hidden="true"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-2 right-2" aria-hidden="true"></span>
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-dark-primary text-headline-sm" aria-hidden="true">precision_manufacturing</span>
              <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">STD // 03</span>
            </div>
            <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">CNC 5-Axis Fleet</h3>
            <p class="font-body text-body-sm text-dark-on-surface-variant pb-2">Hệ thống máy phay, tiện CNC Nhật Bản &amp; Đức vận hành liên tục.</p>
          </article>

          <article class="relative bg-graphite text-warm-ivory border border-steel-border-dark clip-chamfer-sm p-5 shadow-xl flex flex-col gap-3">
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-2 left-2" aria-hidden="true"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-2 right-2" aria-hidden="true"></span>
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-dark-primary text-headline-sm" aria-hidden="true">assignment_turned_in</span>
              <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">STD // 04</span>
            </div>
            <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Truy xuất từng lô</h3>
            <p class="font-body text-body-sm text-dark-on-surface-variant pb-2">Mỗi lô sản phẩm đều đi kèm chứng chỉ vật liệu CO/CQ và báo cáo QC.</p>
          </article>
        </div>
      </div>
    </section>
</main>` as const;
