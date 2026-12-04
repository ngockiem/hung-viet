export const processMainHtml = `<main id="top" class="min-h-[1024px]">

    <!-- HERO: END-TO-END MANUFACTURING WORKFLOW (GRAPHITE) -->
    <section class="relative bg-graphite text-warm-ivory overflow-hidden border-b border-steel-border-dark min-h-[560px] lg:min-h-[610px] flex flex-col lg:flex-row lg:items-center">
      <div class="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img src="/assets/imgs/process_hero_workflow_background.webp" alt="Dây chuyền sản xuất tự động hóa và gia công CNC khép kín tại Hưng Việt" class="w-full h-full object-cover object-center opacity-20">
        <div class="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/95 to-graphite/75"></div>
        <div class="absolute inset-0 blueprint-grid-dark opacity-75"></div>
      </div>

      <!-- Bottom-Left Kinetic Mechanical Gear Cluster -->
      <div class="pointer-events-none absolute bottom-0 left-0 z-[5] overflow-hidden" aria-hidden="true">
        <svg width="360" height="210" viewBox="0 0 360 210" fill="none" class="opacity-30">
          <g transform="translate(68, 168)">
            <g class="anim-spin-cw">
              <circle cx="0" cy="0" r="88" stroke="#87918A" stroke-width="14" stroke-dasharray="15 9"></circle>
              <circle cx="0" cy="0" r="78" stroke="#87918A" stroke-width="1.6"></circle>
              <circle cx="0" cy="0" r="54" stroke="#F26A38" stroke-width="1.2" stroke-dasharray="6 4"></circle>
              <circle cx="0" cy="0" r="24" stroke="#F1F0EA" stroke-width="1.5"></circle>
              <line x1="-78" y1="0" x2="78" y2="0" stroke="#87918A" stroke-width="1.5"></line>
              <line x1="0" y1="-78" x2="0" y2="78" stroke="#87918A" stroke-width="1.5"></line>
              <circle cx="0" cy="0" r="8" fill="#F26A38"></circle>
            </g>
          </g>
          <g transform="translate(178, 114)">
            <g class="anim-spin-ccw">
              <circle cx="0" cy="0" r="38" stroke="#F26A38" stroke-width="9" stroke-dasharray="10 6"></circle>
              <circle cx="0" cy="0" r="31" stroke="#F1F0EA" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="12" stroke="#87918A" stroke-width="1.2"></circle>
              <line x1="-31" y1="0" x2="31" y2="0" stroke="#87918A" stroke-width="1.2"></line>
              <line x1="0" y1="-31" x2="0" y2="31" stroke="#87918A" stroke-width="1.2"></line>
              <circle cx="0" cy="0" r="5" fill="#F1F0EA"></circle>
            </g>
          </g>
          <g transform="translate(216, 184)">
            <g class="anim-spin-cw-fast">
              <circle cx="0" cy="0" r="30" stroke="#87918A" stroke-width="8" stroke-dasharray="8 5"></circle>
              <circle cx="0" cy="0" r="23" stroke="#87918A" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="9" stroke="#F26A38" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="4" fill="#F26A38"></circle>
            </g>
          </g>
        </svg>
      </div>

      <!-- Right-Side Full-Height Slanted Precision Showcase -->
      <div class="hidden lg:block absolute right-0 top-0 bottom-0 left-[49%] z-0 pointer-events-none clip-diagonal-factory-shadow" aria-hidden="true">
        <div class="relative w-full h-full clip-diagonal-factory overflow-hidden bg-graphite-elevated">
          <img src="/assets/imgs/process_01_hero_dfm_analysis.webp" alt="Kỹ sư Hưng Việt kiểm tra chi tiết nhôm CNC theo bản vẽ kỹ thuật DFM" class="w-full h-full object-cover object-center">
          <div class="absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-graphite/40"></div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 w-full h-full z-10">
            <line x1="22" y1="0" x2="0" y2="100" stroke="#F26A38" stroke-width="0.9" stroke-opacity="0.95"></line>
          </svg>
          <span class="absolute top-6 right-6 w-5 h-5 border-t-2 border-r-2 border-industrial-orange z-10"></span>
          <span class="absolute bottom-6 left-8 w-5 h-5 border-b-2 border-l-2 border-industrial-orange z-10"></span>
        </div>
      </div>

      <!-- Top-Right Technical Tag -->
      <div class="hidden sm:flex items-center gap-3 absolute top-6 right-5 md:right-page-margin z-20">
        <div class="bg-graphite/95 border border-steel-border-dark border-l-2 border-l-industrial-orange px-3.5 py-2 rounded-sm shadow-lg">
          <span class="font-mono text-label-sm text-dark-primary block leading-tight" data-design-text-token="label-sm">QUY TRÌNH SẢN XUẤT // 2026</span>
          <span class="font-mono text-label-sm text-warm-ivory/90 block leading-tight mt-0.5" data-design-text-token="label-sm">ISO 9001:2015 • IATF 16949</span>
        </div>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-16 w-full">
        <div class="max-w-xl flex flex-col gap-gutter-md">
          <div class="flex items-center gap-3">
            <span class="w-6 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">QUY TRÌNH SẢN XUẤT KHÉP KÍN 6 BƯỚC</span>
          </div>

          <h1 class="font-display font-extrabold text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance" data-design-text-token="display-lg">
            CHUẨN XÁC TỪNG BƯỚC.<br>
            <span class="text-dark-primary">MINH BẠCH TIẾN ĐỘ.</span>
          </h1>

          <p class="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-lg" data-design-text-token="body-md">
            Mỗi đơn hàng tại Hưng Việt đi qua 6 công đoạn chuẩn hóa — từ phân tích bản vẽ DFM, kiểm định phôi OES, gia công 5 trục đến đo kiểm CMM và xuất xưởng kèm hồ sơ PPAP.
          </p>

          <div class="pt-1 flex flex-wrap items-center gap-3">
            <a href="#quy-trinh-6-buoc" data-gear-color="#A43700" class="btn-gear-solid inline-flex items-center gap-2 px-5 py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors">
              <span data-design-text-token="label-lg">XEM SƠ ĐỒ 6 BƯỚC</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_downward</span>
            </a>
            <a href="#cong-kiem-soat" class="btn-gear-outline inline-flex items-center gap-2 px-5 py-3 border border-steel-border-dark text-warm-ivory font-label text-label-lg rounded-sm">
              <span data-design-text-token="label-lg">CỔNG KIỂM SOÁT QA</span>
            </a>
          </div>

          <!-- Compact 4-Metric Strip -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-steel-border-dark/80 mt-2">
            <div>
              <span class="font-display font-bold text-headline-md text-warm-ivory tabular-nums block">24h</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant">Báo giá &amp; DFM</span>
            </div>
            <div>
              <span class="font-display font-bold text-headline-md text-dark-primary tabular-nums block">6 Bước</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant">Quy trình khép kín</span>
            </div>
            <div>
              <span class="font-display font-bold text-headline-md text-warm-ivory tabular-nums block">100%</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant">Truy vết mã QR</span>
            </div>
            <div>
              <span class="font-display font-bold text-headline-md text-warm-ivory tabular-nums block">99.4%</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant">Đúng hạn OTD</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 1. INTERACTIVE 6-STEP LIVE SVG MANUFACTURING FLOW (WARM IVORY) -->
    <section id="quy-trinh-6-buoc" class="relative bg-warm-ivory text-graphite py-section-mobile lg:py-20 border-b border-steel-border overflow-hidden">
      <div class="absolute inset-0 z-0 blueprint-grid-light pointer-events-none" aria-hidden="true"></div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div class="max-w-2xl">
            <div class="flex items-center gap-2.5 mb-2">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider font-semibold" data-design-text-token="label-sm">QUY TRÌNH SẢN XUẤT KHÉP KÍN // BƯỚC 01 → 06</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              Sơ đồ vận hành <span class="text-light-primary">6 công đoạn chuẩn hóa.</span>
            </h2>
          </div>
          <p class="font-body text-body-sm text-light-on-surface-variant max-w-md" data-design-text-token="body-sm">
            Chọn từng trạm công đoạn trên sơ đồ để xem ảnh thực tế tại xưởng, tài liệu bàn giao và tiêu chuẩn kiểm soát chất lượng.
          </p>
        </div>

        <!-- Unified White Pipeline + Step Detail Container -->
        <div class="bg-white border border-steel-border rounded-sm shadow-sm overflow-hidden">
          <!-- Top: Master Animated SVG 6-Station Flow Bar -->
          <div class="p-4 sm:p-6 md:pb-0">
            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-label-sm text-light-on-surface-variant border-b border-steel-border pb-3 mb-4">
              <span class="font-semibold text-graphite">DÂY CHUYỀN SẢN XUẤT TRỰC TIẾP // GIÁM SÁT MES</span>
              <span class="text-light-primary font-semibold">CHỌN Ô TRÒN ĐỂ XEM CHI TIẾT</span>
            </div>

            <!-- Horizontal Animated Flow SVG (Desktop/Tablet) - Text Above Circles + Connector Line Down -->
            <div class="hidden md:block">
              <svg viewBox="0 0 1120 176" class="w-full h-auto block" role="img" aria-label="Sơ đồ dòng chảy 6 bước quy trình sản xuất cơ khí chính xác Hưng Việt">
                <!-- Base Connecting Track -->
                <line x1="95" y1="100" x2="1025" y2="100" stroke="#C9CBC4" stroke-width="3"></line>
                <!-- Animated Flow Signal Line -->
                <line x1="95" y1="100" x2="1025" y2="100" stroke="#F26A38" stroke-width="2.5" class="anim-flow-dash"></line>

                <!-- Station 1 -->
                <g data-step-node="1" class="flow-svg-node cursor-pointer" transform="translate(95, 100)">
                  <text x="0" y="-54" text-anchor="middle" fill="#171C1A" font-family="Barlow Condensed, sans-serif" font-size="15" font-weight="700">TIẾP NHẬN &amp; DFM</text>
                  <text x="0" y="-36" text-anchor="middle" fill="#454C47" font-family="JetBrains Mono, monospace" font-size="10">0 – 24 GIỜ</text>
                  <line x1="0" y1="24" x2="0" y2="76" stroke="#F26A38" stroke-width="2.5" class="flow-connector"></line>
                  <circle cx="0" cy="74" r="3.5" fill="#F26A38" class="flow-connector-dot"></circle>
                  <circle cx="0" cy="0" r="30" fill="none" stroke="#F26A38" stroke-width="1.5" class="flow-pulse anim-pulse-ring"></circle>
                  <circle cx="0" cy="0" r="24" fill="#171C1A" stroke="#F26A38" stroke-width="2.5" class="flow-circle"></circle>
                  <text x="0" y="5" text-anchor="middle" fill="#F1F0EA" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" class="flow-num">01</text>
                </g>

                <!-- Station 2 -->
                <g data-step-node="2" class="flow-svg-node cursor-pointer" transform="translate(281, 100)">
                  <text x="0" y="-54" text-anchor="middle" fill="#171C1A" font-family="Barlow Condensed, sans-serif" font-size="15" font-weight="700">PHÔI &amp; IQC OES</text>
                  <text x="0" y="-36" text-anchor="middle" fill="#454C47" font-family="JetBrains Mono, monospace" font-size="10">CO/CQ • MÃ QR</text>
                  <line x1="0" y1="24" x2="0" y2="76" stroke="#F26A38" stroke-width="2.5" class="flow-connector hidden"></line>
                  <circle cx="0" cy="74" r="3.5" fill="#F26A38" class="flow-connector-dot hidden"></circle>
                  <circle cx="0" cy="0" r="30" fill="none" stroke="#F26A38" stroke-width="1.5" class="flow-pulse hidden anim-pulse-ring"></circle>
                  <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#87918A" stroke-width="2" class="flow-circle"></circle>
                  <text x="0" y="5" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" class="flow-num">02</text>
                </g>

                <!-- Station 3 -->
                <g data-step-node="3" class="flow-svg-node cursor-pointer" transform="translate(467, 100)">
                  <text x="0" y="-54" text-anchor="middle" fill="#171C1A" font-family="Barlow Condensed, sans-serif" font-size="15" font-weight="700">LẬP TRÌNH CAM 5X</text>
                  <text x="0" y="-36" text-anchor="middle" fill="#454C47" font-family="JetBrains Mono, monospace" font-size="10">MÔ PHỎNG &amp; ĐỒ GÁ</text>
                  <line x1="0" y1="24" x2="0" y2="76" stroke="#F26A38" stroke-width="2.5" class="flow-connector hidden"></line>
                  <circle cx="0" cy="74" r="3.5" fill="#F26A38" class="flow-connector-dot hidden"></circle>
                  <circle cx="0" cy="0" r="30" fill="none" stroke="#F26A38" stroke-width="1.5" class="flow-pulse hidden anim-pulse-ring"></circle>
                  <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#87918A" stroke-width="2" class="flow-circle"></circle>
                  <text x="0" y="5" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" class="flow-num">03</text>
                </g>

                <!-- Station 4 -->
                <g data-step-node="4" class="flow-svg-node cursor-pointer" transform="translate(653, 100)">
                  <text x="0" y="-54" text-anchor="middle" fill="#171C1A" font-family="Barlow Condensed, sans-serif" font-size="15" font-weight="700">GIA CÔNG CNC</text>
                  <text x="0" y="-36" text-anchor="middle" fill="#454C47" font-family="JetBrains Mono, monospace" font-size="10">±0.005 MM • ĐO TRONG CHUYỀN</text>
                  <line x1="0" y1="24" x2="0" y2="76" stroke="#F26A38" stroke-width="2.5" class="flow-connector hidden"></line>
                  <circle cx="0" cy="74" r="3.5" fill="#F26A38" class="flow-connector-dot hidden"></circle>
                  <circle cx="0" cy="0" r="30" fill="none" stroke="#F26A38" stroke-width="1.5" class="flow-pulse hidden anim-pulse-ring"></circle>
                  <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#87918A" stroke-width="2" class="flow-circle"></circle>
                  <text x="0" y="5" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" class="flow-num">04</text>
                </g>

                <!-- Station 5 -->
                <g data-step-node="5" class="flow-svg-node cursor-pointer" transform="translate(839, 100)">
                  <text x="0" y="-54" text-anchor="middle" fill="#171C1A" font-family="Barlow Condensed, sans-serif" font-size="15" font-weight="700">BỀ MẶT &amp; NHIỆT</text>
                  <text x="0" y="-36" text-anchor="middle" fill="#454C47" font-family="JetBrains Mono, monospace" font-size="10">ANODIZE • ĐỘ CỨNG HRC</text>
                  <line x1="0" y1="24" x2="0" y2="76" stroke="#F26A38" stroke-width="2.5" class="flow-connector hidden"></line>
                  <circle cx="0" cy="74" r="3.5" fill="#F26A38" class="flow-connector-dot hidden"></circle>
                  <circle cx="0" cy="0" r="30" fill="none" stroke="#F26A38" stroke-width="1.5" class="flow-pulse hidden anim-pulse-ring"></circle>
                  <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#87918A" stroke-width="2" class="flow-circle"></circle>
                  <text x="0" y="5" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" class="flow-num">05</text>
                </g>

                <!-- Station 6 -->
                <g data-step-node="6" class="flow-svg-node cursor-pointer" transform="translate(1025, 100)">
                  <text x="0" y="-54" text-anchor="middle" fill="#171C1A" font-family="Barlow Condensed, sans-serif" font-size="15" font-weight="700">CMM &amp; XUẤT XƯỞNG</text>
                  <text x="0" y="-36" text-anchor="middle" fill="#454C47" font-family="JetBrains Mono, monospace" font-size="10">HỒ SƠ PPAP • XUẤT XƯỞNG</text>
                  <line x1="0" y1="24" x2="0" y2="76" stroke="#F26A38" stroke-width="2.5" class="flow-connector hidden"></line>
                  <circle cx="0" cy="74" r="3.5" fill="#F26A38" class="flow-connector-dot hidden"></circle>
                  <circle cx="0" cy="0" r="30" fill="none" stroke="#F26A38" stroke-width="1.5" class="flow-pulse hidden anim-pulse-ring"></circle>
                  <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#87918A" stroke-width="2" class="flow-circle"></circle>
                  <text x="0" y="5" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" class="flow-num">06</text>
                </g>
              </svg>
            </div>

            <!-- Mobile Compact Circle Selector (Visible only < md) -->
            <div class="grid grid-cols-3 gap-2.5 md:hidden pb-2">
              <button type="button" data-step="1" class="flow-mobile-btn flex flex-col items-center text-center p-2 rounded-sm border border-industrial-orange bg-warm-ivory/60 transition-colors">
                <span class="flow-mobile-circle w-8 h-8 rounded-full bg-graphite text-warm-ivory border-2 border-industrial-orange font-mono text-label-sm font-bold flex items-center justify-center mb-1">01</span>
                <span class="font-headline font-bold text-body-sm text-graphite leading-tight">Tiếp nhận &amp; DFM</span>
              </button>
              <button type="button" data-step="2" class="flow-mobile-btn flex flex-col items-center text-center p-2 rounded-sm border border-steel-border bg-white transition-colors">
                <span class="flow-mobile-circle w-8 h-8 rounded-full bg-white text-graphite border border-steel-border font-mono text-label-sm font-bold flex items-center justify-center mb-1">02</span>
                <span class="font-headline font-bold text-body-sm text-graphite leading-tight">Phôi &amp; IQC OES</span>
              </button>
              <button type="button" data-step="3" class="flow-mobile-btn flex flex-col items-center text-center p-2 rounded-sm border border-steel-border bg-white transition-colors">
                <span class="flow-mobile-circle w-8 h-8 rounded-full bg-white text-graphite border border-steel-border font-mono text-label-sm font-bold flex items-center justify-center mb-1">03</span>
                <span class="font-headline font-bold text-body-sm text-graphite leading-tight">Lập trình CAM</span>
              </button>
              <button type="button" data-step="4" class="flow-mobile-btn flex flex-col items-center text-center p-2 rounded-sm border border-steel-border bg-white transition-colors">
                <span class="flow-mobile-circle w-8 h-8 rounded-full bg-white text-graphite border border-steel-border font-mono text-label-sm font-bold flex items-center justify-center mb-1">04</span>
                <span class="font-headline font-bold text-body-sm text-graphite leading-tight">Gia công CNC</span>
              </button>
              <button type="button" data-step="5" class="flow-mobile-btn flex flex-col items-center text-center p-2 rounded-sm border border-steel-border bg-white transition-colors">
                <span class="flow-mobile-circle w-8 h-8 rounded-full bg-white text-graphite border border-steel-border font-mono text-label-sm font-bold flex items-center justify-center mb-1">05</span>
                <span class="font-headline font-bold text-body-sm text-graphite leading-tight">Bề mặt &amp; Nhiệt</span>
              </button>
              <button type="button" data-step="6" class="flow-mobile-btn flex flex-col items-center text-center p-2 rounded-sm border border-steel-border bg-white transition-colors">
                <span class="flow-mobile-circle w-8 h-8 rounded-full bg-white text-graphite border border-steel-border font-mono text-label-sm font-bold flex items-center justify-center mb-1">06</span>
                <span class="font-headline font-bold text-body-sm text-graphite leading-tight">CMM &amp; Xuất xưởng</span>
              </button>
            </div>
          </div>

          <!-- Bottom: Connected White Step Detail Stage -->
          <div id="proc-detail-card" class="border-t border-steel-border bg-white text-graphite p-5 sm:p-8 overflow-hidden">
            <div id="proc-detail-inner" class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <!-- Left 7 Cols: Full-Bleed Real Step Photography -->
              <div class="lg:col-span-7 relative aspect-[16/9] bg-warm-ivory border border-steel-border rounded-sm overflow-hidden">
                <!-- Skeleton Shimmer Overlay when switching/loading -->
                <div id="proc-img-skeleton" class="absolute inset-0 z-10 proc-skeleton-shimmer opacity-0 pointer-events-none transition-opacity duration-200" aria-hidden="true"></div>
                <img id="proc-step-img" src="/assets/imgs/process_01_hero_dfm_analysis.webp" alt="Kỹ sư phân tích bản vẽ 3D CAD và tối ưu thiết kế gia công DFM tại Hưng Việt" class="w-full h-full object-cover object-center transition-opacity duration-300">
              </div>

              <!-- Right 5 Cols: Step Details, Deliverables & Quality Gate -->
              <div class="lg:col-span-5 flex flex-col gap-4">
                <div class="flex items-center gap-2.5">
                  <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
                  <span id="proc-step-tag" class="font-mono text-label-sm text-light-primary font-semibold uppercase" data-design-text-token="label-sm">BƯỚC 01 // TIẾP NHẬN &amp; DFM</span>
                </div>

                <h3 id="proc-step-title" class="font-display font-bold text-headline-lg-mobile md:text-headline-lg text-graphite" data-design-text-token="headline-lg">
                  Phân tích bản vẽ &amp; Tối ưu thiết kế DFM
                </h3>

                <p id="proc-step-desc" class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                  Kỹ sư quy trình rà soát file 3D (STEP/IGES) và bản vẽ 2D GD&amp;T, phát hiện sớm điểm thắt gia công, tối ưu bán kính góc lượn và báo giá minh bạch trong 24 giờ.
                </p>

                <div class="grid grid-cols-2 gap-3 pt-2 border-t border-steel-border">
                  <div class="p-3 bg-warm-ivory/60 border border-steel-border rounded-sm">
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">TÀI LIỆU ĐẦU RA</span>
                    <span id="proc-step-doc" class="font-body text-body-sm text-graphite font-semibold mt-0.5 block">Báo cáo DFM &amp; Báo giá</span>
                  </div>
                  <div class="p-3 bg-warm-ivory/60 border border-steel-border rounded-sm">
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">CỔNG KIỂM SOÁT</span>
                    <span id="proc-step-gate" class="font-body text-body-sm text-light-primary font-semibold mt-0.5 block">Duyệt hợp đồng 100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. CLOSED-LOOP QUALITY GATE FLOW (GRAPHITE MECHANICAL SHOWCASE) -->
    <section id="cong-kiem-soat" class="relative bg-graphite text-warm-ivory py-section-mobile lg:py-20 border-b border-steel-border-dark overflow-hidden">
      <!-- Blueprint Grid + Animated Mechanical Gear Background -->
      <div class="absolute inset-0 z-0 blueprint-grid-dark pointer-events-none opacity-85" aria-hidden="true"></div>

      <!-- Top-Left Precision Vernier & Gear Cluster -->
      <div class="pointer-events-none absolute -top-12 -left-12 z-0 overflow-hidden opacity-15" aria-hidden="true">
        <svg width="280" height="220" viewBox="0 0 280 220" fill="none">
          <g transform="translate(80, 74)">
            <g class="anim-spin-cw">
              <circle cx="0" cy="0" r="64" stroke="#87918A" stroke-width="10" stroke-dasharray="12 7"></circle>
              <circle cx="0" cy="0" r="56" stroke="#87918A" stroke-width="1.4"></circle>
              <circle cx="0" cy="0" r="36" stroke="#F26A38" stroke-width="1.2" stroke-dasharray="5 4"></circle>
              <line x1="-56" y1="0" x2="56" y2="0" stroke="#87918A" stroke-width="1.2"></line>
              <line x1="0" y1="-56" x2="0" y2="56" stroke="#87918A" stroke-width="1.2"></line>
              <circle cx="0" cy="0" r="6" fill="#F26A38"></circle>
            </g>
          </g>
          <g transform="translate(174, 122)">
            <g class="anim-spin-ccw">
              <circle cx="0" cy="0" r="32" stroke="#F26A38" stroke-width="7" stroke-dasharray="8 5"></circle>
              <circle cx="0" cy="0" r="26" stroke="#F1F0EA" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="4" fill="#F1F0EA"></circle>
            </g>
          </g>
        </svg>
      </div>

      <!-- Bottom-Right Interlocking Mechanical Gear Cluster -->
      <div class="pointer-events-none absolute bottom-0 right-0 z-0 overflow-hidden opacity-30" aria-hidden="true">
        <svg width="400" height="240" viewBox="0 0 400 240" fill="none">
          <g transform="translate(310, 178)">
            <g class="anim-spin-ccw">
              <circle cx="0" cy="0" r="96" stroke="#87918A" stroke-width="14" stroke-dasharray="16 9"></circle>
              <circle cx="0" cy="0" r="85" stroke="#87918A" stroke-width="1.6"></circle>
              <circle cx="0" cy="0" r="58" stroke="#F26A38" stroke-width="1.3" stroke-dasharray="6 4"></circle>
              <circle cx="0" cy="0" r="24" stroke="#F1F0EA" stroke-width="1.4"></circle>
              <line x1="-85" y1="0" x2="85" y2="0" stroke="#87918A" stroke-width="1.4"></line>
              <line x1="0" y1="-85" x2="0" y2="85" stroke="#87918A" stroke-width="1.4"></line>
              <circle cx="0" cy="0" r="8" fill="#F26A38"></circle>
            </g>
          </g>
          <g transform="translate(190, 128)">
            <g class="anim-spin-cw">
              <circle cx="0" cy="0" r="42" stroke="#F26A38" stroke-width="9" stroke-dasharray="10 6"></circle>
              <circle cx="0" cy="0" r="35" stroke="#F1F0EA" stroke-width="1.2"></circle>
              <line x1="-35" y1="0" x2="35" y2="0" stroke="#87918A" stroke-width="1.2"></line>
              <line x1="0" y1="-35" x2="0" y2="35" stroke="#87918A" stroke-width="1.2"></line>
              <circle cx="0" cy="0" r="5" fill="#F1F0EA"></circle>
            </g>
          </g>
          <g transform="translate(148, 200)">
            <g class="anim-spin-cw-fast">
              <circle cx="0" cy="0" r="28" stroke="#87918A" stroke-width="7" stroke-dasharray="7 4"></circle>
              <circle cx="0" cy="0" r="21" stroke="#87918A" stroke-width="1.1"></circle>
              <circle cx="0" cy="0" r="4" fill="#F26A38"></circle>
            </g>
          </g>
        </svg>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <!-- Left 5 Cols: Quality Gate Commitments -->
          <div class="lg:col-span-5 flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider font-semibold" data-design-text-token="label-sm">HỆ THỐNG CHẤT LƯỢNG ZERO-DEFECT</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-warm-ivory text-balance" data-design-text-token="display-md">
              4 cổng chặn lỗi <span class="text-dark-primary">khép kín tại xưởng.</span>
            </h2>
            <p class="font-body text-body-md text-dark-on-surface-variant text-pretty" data-design-text-token="body-md">
              Không để sai số kỹ thuật lọt sang công đoạn sau. Mọi chi tiết cơ khí đều phải vượt qua kiểm định đầu vào (IQC), duyệt mẫu đầu tiên (FAI), kiểm soát theo ca (IPQC) và nghiệm thu CMM (OQC).
            </p>

            <div class="grid grid-cols-1 gap-3 pt-1">
              <div class="p-3.5 bg-graphite-elevated/95 border border-steel-border-dark border-l-2 border-l-industrial-orange rounded-sm flex items-center justify-between gap-4">
                <div>
                  <span class="font-headline font-bold text-headline-sm text-warm-ivory block">01. IQC — Kiểm định phôi &amp; Quang phổ OES</span>
                  <span class="font-body text-body-sm text-dark-on-surface-variant">Phân tích 28 nguyên tố &amp; đối chiếu chứng chỉ CO/CQ</span>
                </div>
                <span class="font-mono text-label-sm text-dark-primary font-semibold shrink-0">100% LÔ HÀNG</span>
              </div>

              <div class="p-3.5 bg-graphite-elevated/95 border border-steel-border-dark border-l-2 border-l-industrial-orange rounded-sm flex items-center justify-between gap-4">
                <div>
                  <span class="font-headline font-bold text-headline-sm text-warm-ivory block">02. FAI — Duyệt mẫu đầu tiên</span>
                  <span class="font-body text-body-sm text-dark-on-surface-variant">Đo kiểm 100% kích thước GD&amp;T trước khi chạy loạt</span>
                </div>
                <span class="font-mono text-label-sm text-dark-primary font-semibold shrink-0">TRƯỚC LOẠT</span>
              </div>

              <div class="p-3.5 bg-graphite-elevated/95 border border-steel-border-dark border-l-2 border-l-industrial-orange rounded-sm flex items-center justify-between gap-4">
                <div>
                  <span class="font-headline font-bold text-headline-sm text-warm-ivory block">03. IPQC — Đo kiểm định kỳ trên chuyền</span>
                  <span class="font-body text-body-sm text-dark-on-surface-variant">Theo dõi biểu đồ SPC &amp; bù trừ độ mòn dao tự động</span>
                </div>
                <span class="font-mono text-label-sm text-dark-primary font-semibold shrink-0">MỖI 2 GIỜ</span>
              </div>

              <div class="p-3.5 bg-graphite-elevated/95 border border-steel-border-dark border-l-2 border-l-industrial-orange rounded-sm flex items-center justify-between gap-4">
                <div>
                  <span class="font-headline font-bold text-headline-sm text-warm-ivory block">04. OQC — Nghiệm thu CMM &amp; PPAP Lv.3</span>
                  <span class="font-body text-body-sm text-dark-on-surface-variant">Quét tọa độ 3D phòng lạnh 20°C &amp; đóng gói VCI</span>
                </div>
                <span class="font-mono text-label-sm text-dark-primary font-semibold shrink-0">CPK ≥ 1.67</span>
              </div>
            </div>
          </div>

          <!-- Right 7 Cols: Mechanical QA Inspection Console & Animated Closed-Loop SVG -->
          <div class="lg:col-span-7 bg-graphite-elevated/95 border border-steel-border-dark rounded-sm p-5 sm:p-7 shadow-2xl">
            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-label-sm text-dark-on-surface-variant border-b border-steel-border-dark pb-3 mb-4">
              <span class="font-semibold text-warm-ivory">SƠ ĐỒ KIỂM SOÁT CHẤT LƯỢNG KHÉP KÍN</span>
              <span class="text-dark-primary font-semibold">ISO 9001:2015 • IATF 16949</span>
            </div>

            <svg viewBox="0 0 680 330" class="w-full h-auto" role="img" aria-label="Sơ đồ cơ khí động 4 cổng kiểm soát chất lượng khép kín IQC FAI IPQC OQC">
              <!-- Engineering Background Grid -->
              <g stroke="#2E3530" stroke-width="0.7">
                <line x1="0" y1="55" x2="680" y2="55"></line><line x1="0" y1="110" x2="680" y2="110"></line><line x1="0" y1="165" x2="680" y2="165"></line><line x1="0" y1="220" x2="680" y2="220"></line><line x1="0" y1="275" x2="680" y2="275"></line>
                <line x1="136" y1="0" x2="136" y2="330"></line><line x1="272" y1="0" x2="272" y2="330"></line><line x1="408" y1="0" x2="408" y2="330"></line><line x1="544" y1="0" x2="544" y2="330"></line>
              </g>

              <!-- Top Overhead Gantry Rail -->
              <rect x="34" y="26" width="612" height="10" rx="1" fill="#2A312C" stroke="#87918A" stroke-width="1"></rect>
              <!-- Moving Optical QA Head on Gantry -->
              <g class="anim-laser-x">
                <rect x="190" y="18" width="44" height="22" rx="1" fill="#171C1A" stroke="#F26A38" stroke-width="1.5"></rect>
                <line x1="212" y1="40" x2="212" y2="96" stroke="#F26A38" stroke-width="1.6" stroke-dasharray="4 3"></line>
                <polygon points="212,40 198,96 226,96" fill="#F26A38" opacity="0.14"></polygon>
              </g>

              <!-- Main Forward Conveyor Track -->
              <line x1="54" y1="142" x2="626" y2="142" stroke="#3D4640" stroke-width="4"></line>
              <line x1="54" y1="142" x2="626" y2="142" stroke="#F26A38" stroke-width="2.5" class="anim-flow-dash"></line>

              <!-- Feedback Reject / CAPA Return Loop -->
              <path d="M582 184 V252 H98 V184" fill="none" stroke="#87918A" stroke-width="1.5" stroke-dasharray="6 5"></path>
              <path d="M582 184 V252 H98 V184" fill="none" stroke="#F26A38" stroke-width="2" class="anim-flow-dash"></path>
              <rect x="196" y="236" width="288" height="30" rx="2" fill="#171C1A" stroke="#F26A38" stroke-width="1.3"></rect>
              <text x="340" y="255" text-anchor="middle" fill="#F1F0EA" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">CÁCH LY LỖI NG &amp; PHẢN HỒI CAPA</text>

              <!-- Gate 1: IQC -->
              <g transform="translate(98, 142)">
                <rect x="-56" y="-42" width="112" height="84" rx="2" fill="#171C1A" stroke="#87918A" stroke-width="1.6"></rect>
                <rect x="-56" y="-42" width="112" height="5" fill="#F26A38"></rect>
                <circle cx="0" cy="-42" r="11" fill="#F26A38"></circle>
                <text x="0" y="-38" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">01</text>
                <text x="0" y="-6" text-anchor="middle" fill="#F1F0EA" font-family="Barlow Condensed, sans-serif" font-size="19" font-weight="700">IQC PHÔI</text>
                <text x="0" y="14" text-anchor="middle" fill="#B8C0BA" font-family="JetBrains Mono, monospace" font-size="9.5">OES • CO/CQ</text>
                <text x="0" y="30" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="9">ĐẠT 100%</text>
              </g>

              <!-- Gate 2: FAI -->
              <g transform="translate(259, 142)">
                <rect x="-56" y="-42" width="112" height="84" rx="2" fill="#171C1A" stroke="#87918A" stroke-width="1.6"></rect>
                <rect x="-56" y="-42" width="112" height="5" fill="#F26A38"></rect>
                <circle cx="0" cy="-42" r="11" fill="#F26A38"></circle>
                <text x="0" y="-38" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">02</text>
                <text x="0" y="-6" text-anchor="middle" fill="#F1F0EA" font-family="Barlow Condensed, sans-serif" font-size="19" font-weight="700">FAI MẪU ĐẦU</text>
                <text x="0" y="14" text-anchor="middle" fill="#B8C0BA" font-family="JetBrains Mono, monospace" font-size="9.5">100% KÍCH THƯỚC</text>
                <text x="0" y="30" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="9">DUYỆT LOẠT</text>
              </g>

              <!-- Gate 3: IPQC -->
              <g transform="translate(421, 142)">
                <rect x="-56" y="-42" width="112" height="84" rx="2" fill="#171C1A" stroke="#87918A" stroke-width="1.6"></rect>
                <rect x="-56" y="-42" width="112" height="5" fill="#F26A38"></rect>
                <circle cx="0" cy="-42" r="11" fill="#F26A38"></circle>
                <text x="0" y="-38" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">03</text>
                <text x="0" y="-6" text-anchor="middle" fill="#F1F0EA" font-family="Barlow Condensed, sans-serif" font-size="19" font-weight="700">IPQC CHUYỀN</text>
                <text x="0" y="14" text-anchor="middle" fill="#B8C0BA" font-family="JetBrains Mono, monospace" font-size="9.5">SPC MỖI 2 GIỜ</text>
                <text x="0" y="30" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="9">ỔN ĐỊNH ±0.005</text>
              </g>

              <!-- Gate 4: OQC -->
              <g transform="translate(582, 142)">
                <circle cx="0" cy="0" r="56" fill="none" stroke="#F26A38" stroke-width="1.2" class="anim-pulse-ring"></circle>
                <rect x="-56" y="-42" width="112" height="84" rx="2" fill="#202622" stroke="#F26A38" stroke-width="2"></rect>
                <rect x="-56" y="-42" width="112" height="5" fill="#F26A38"></rect>
                <circle cx="0" cy="-42" r="11" fill="#F26A38"></circle>
                <text x="0" y="-38" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">04</text>
                <text x="0" y="-6" text-anchor="middle" fill="#F1F0EA" font-family="Barlow Condensed, sans-serif" font-size="19" font-weight="700">OQC / PPAP</text>
                <text x="0" y="14" text-anchor="middle" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="9.5">CMM 20°C • LV.3</text>
                <text x="0" y="30" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="9">XUẤT XƯỞNG 100%</text>
              </g>

              <!-- Bottom Telemetry Strip -->
              <g transform="translate(42, 286)">
                <rect x="0" y="0" width="596" height="30" rx="2" fill="#171C1A" stroke="#2E3530" stroke-width="1"></rect>
                <text x="16" y="19" fill="#B8C0BA" font-family="JetBrains Mono, monospace" font-size="9.5">DUNG SAI: <tspan fill="#F1F0EA" font-weight="700">±0.005 MM</tspan></text>
                <text x="195" y="19" fill="#B8C0BA" font-family="JetBrains Mono, monospace" font-size="9.5">CHỈ SỐ CPK: <tspan fill="#F26A38" font-weight="700">≥ 1.67</tspan></text>
                <text x="360" y="19" fill="#B8C0BA" font-family="JetBrains Mono, monospace" font-size="9.5">TRUY VẾT: <tspan fill="#F1F0EA" font-weight="700">100% MÃ QR</tspan></text>
                <text x="512" y="19" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">ZERO-DEFECT</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. LOGISTICS & DELIVERY CAPABILITY (2/3 FULL-HEIGHT ILLUSTRATION + 1/3 TRANSIT METRICS) -->
    <section id="tien-do-san-xuat" class="relative bg-warm-ivory text-graphite border-b border-steel-border overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <!-- Left 2/3 Width, Full Section Height: Technical Logistics Illustration -->
        <div class="lg:col-span-8 relative min-h-[340px] lg:min-h-[540px] bg-graphite border-b lg:border-b-0 lg:border-r border-steel-border overflow-hidden">
          <img src="/assets/imgs/process_07_global_logistics_delivery.webp" alt="Sơ đồ minh họa năng lực vận chuyển từ kho Hưng Việt qua máy bay, tàu lửa, xe container và tàu biển đến đối tác trong và ngoài nước" class="w-full h-full object-cover object-center" loading="lazy">
        </div>

        <!-- Right 1/3 Width: Concise Delivery & Transit Times -->
        <div class="lg:col-span-4 relative bg-warm-ivory blueprint-grid-light p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div class="flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary font-semibold uppercase tracking-wider" data-design-text-token="label-sm">NĂNG LỰC VẬN CHUYỂN &amp; GIAO NHẬN</span>
            </div>

            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite leading-[1.12]" data-design-text-token="display-md">
              Giao hàng <span class="whitespace-nowrap">đúng hẹn.</span><br>
              <span class="text-light-primary whitespace-nowrap">Mọi điểm đến.</span>
            </h2>

            <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Đóng gói VCI chống gỉ chuẩn xuất khẩu, giao tận kho nhà máy FDI trong nước và vận chuyển quốc tế qua đường hàng không, đường biển.
            </p>

            <!-- Unified Compact Transit Time & OTD Table -->
            <div class="bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm">
              <div class="divide-y divide-steel-border">
                <div class="px-4 py-3 flex items-center justify-between gap-3">
                  <span class="font-body font-semibold text-body-md text-graphite">Nội địa</span>
                  <span class="font-display font-extrabold text-headline-sm text-light-primary tabular-nums shrink-0">24 – 48 Giờ</span>
                </div>
                <div class="px-4 py-3 flex items-center justify-between gap-3">
                  <span class="font-body font-semibold text-body-md text-graphite">Hàng không</span>
                  <span class="font-display font-extrabold text-headline-sm text-graphite tabular-nums shrink-0">3 – 5 Ngày</span>
                </div>
                <div class="px-4 py-3 flex items-center justify-between gap-3">
                  <span class="font-body font-semibold text-body-md text-graphite">Đường biển</span>
                  <span class="font-display font-extrabold text-headline-sm text-graphite tabular-nums shrink-0">14 – 25 Ngày</span>
                </div>
              </div>
              <div class="flex items-center justify-between gap-3 bg-graphite text-warm-ivory px-4 py-3 border-t border-steel-border-dark">
                <span class="font-mono text-label-sm text-dark-on-surface-variant uppercase">Đúng cam kết</span>
                <span class="font-display font-extrabold text-headline-sm text-dark-primary tabular-nums shrink-0">99.4% OTD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
</main>` as const;
