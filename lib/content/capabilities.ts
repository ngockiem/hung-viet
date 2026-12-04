export const capabilitiesMainHtml = `<main id="top" class="min-h-[1024px]">

    <!-- HERO: MANUFACTURING CAPACITY & LIVE PLANT TELEMETRY (GRAPHITE) -->
    <section class="relative bg-graphite text-warm-ivory overflow-hidden border-b border-steel-border-dark min-h-[560px] lg:min-h-[610px] flex flex-col lg:flex-row lg:items-center">
      <!-- Layered Background Photo + Grid -->
      <div class="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img src="/assets/imgs/capabilities_hero_cnc_hall_background.webp" alt="Hệ thống nhà xưởng gia công CNC công suất lớn tại Hưng Việt" class="w-full h-full object-cover object-center opacity-20">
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
          <img src="/assets/imgs/capabilities_hero_industrial_machining.webp" alt="Trung tâm gia công CNC 5 trục công suất lớn tại nhà máy Hưng Việt" class="w-full h-full object-cover object-center">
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
          <span class="font-mono text-label-sm text-dark-primary block leading-tight" data-design-text-token="label-sm">NĂNG LỰC SẢN XUẤT // 18.500 M²</span>
          <span class="font-mono text-label-sm text-warm-ivory/90 block leading-tight mt-0.5" data-design-text-token="label-sm">ISO 9001:2015 • IATF 16949 • 3 NHÀ MÁY 24/7</span>
        </div>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-16 w-full">
        <div class="max-w-xl flex flex-col gap-gutter-md">
          <div class="flex items-center gap-2.5">
            <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">NĂNG LỰC SẢN XUẤT &amp; QUY MÔ NHÀ MÁY</span>
          </div>

          <h1 class="font-display font-extrabold text-display-lg-mobile md:text-display-lg text-warm-ivory uppercase tracking-tight text-balance" data-design-text-token="display-lg">
            NĂNG LỰC SẢN XUẤT <span class="text-dark-primary">QUY MÔ CÔNG NGHIỆP.</span>
          </h1>

          <p class="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-lg" data-design-text-token="body-md">
            Hệ thống 3 nhà máy chuyên biệt tại Bắc Ninh, Hải Phòng &amp; TP.HCM kết nối trực tiếp từ trung tâm điều hành Hà Nội — vận hành 85+ trung tâm CNC đa trục, dây chuyền robot và phòng đo CMM đạt chuẩn kiểm định đối tác FDI.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <a href="#he-thong-may" data-gear-color="#A43700" class="btn-gear-solid inline-flex items-center gap-2 px-5 py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors duration-state-change">
              <span data-design-text-token="label-lg">DANH MỤC THIẾT BỊ &amp; MÁY MÓC</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_downward</span>
            </a>
            <a href="/contact" class="btn-gear-outline inline-flex items-center gap-2 px-5 py-3 bg-transparent border border-steel-border-dark text-warm-ivory font-label text-label-lg rounded-sm">
              <span data-design-text-token="label-lg">ĐẶT LỊCH AUDIT NHÀ MÁY</span>
            </a>
          </div>

          <!-- 4 Compact B2B Capacity KPIs -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-steel-border-dark">
            <div>
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">18.500 m²</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Diện tích 3 nhà máy</div>
            </div>
            <div>
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">85+</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Máy CNC &amp; Robot</div>
            </div>
            <div>
              <div class="font-display font-bold text-headline-sm text-dark-primary tabular-nums leading-tight" data-design-text-token="headline-sm">±0.003 mm</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Độ chính xác CMM</div>
            </div>
            <div>
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">99.4%</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Giao hàng đúng hạn</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 1. FAMILY-TREE NETWORK & LIGHT TECHNICAL BLUEPRINT LIVE FLOW (WARM IVORY) -->
    <section id="nha-may" class="relative bg-warm-ivory text-graphite py-section-mobile lg:py-20 border-b border-steel-border overflow-hidden">
      <div class="absolute inset-0 z-0 blueprint-grid-light pointer-events-none" aria-hidden="true"></div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <!-- Section Heading -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-10">
          <div>
            <div class="flex items-center gap-2.5 mb-2">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider" data-design-text-token="label-sm">CẤU TRÚC HỆ THỐNG // 01 ĐẦU NÃO &amp; 03 CƠ SỞ</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              Mạng lưới sản xuất <span class="text-light-primary">chuẩn chuỗi cung ứng FDI.</span>
            </h2>
          </div>
          <p class="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty" data-design-text-token="body-md">
            Nhấp vào từng đơn vị trong sơ đồ cây bên dưới để xem quy mô, công việc, tiêu chuẩn và bản vẽ dòng chảy kỹ thuật riêng.
          </p>
        </div>

        <!-- FAMILY-TREE HIERARCHY (LIGHT BLUEPRINT) -->
        <div class="flex flex-col items-center">
          <!-- Root Node: Đầu não Hà Nội (Default Active) -->
          <div class="w-full max-w-md">
            <button type="button" role="tab" aria-selected="true" data-plant="hanoi" class="plant-tab w-full text-left p-5 rounded-sm bg-white border-2 border-industrial-orange shadow-lg flex items-center justify-between gap-4 transition-all cursor-pointer">
              <div>
                <div class="flex items-center gap-2">
                  <span class="plant-dot w-2.5 h-2.5 rounded-full bg-industrial-orange inline-block"></span>
                  <span class="plant-code font-mono text-label-sm text-light-primary font-semibold">HQ // ĐẦU NÃO HÀ NỘI</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mt-1" data-design-text-token="headline-sm">Trung tâm Điều hành, R&amp;D &amp; MES</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-0.5" data-design-text-token="body-sm">Điều phối toàn hệ thống • CAD/CAM &amp; QA Trung tâm</p>
              </div>
              <span class="plant-icon material-symbols-outlined text-headline-md text-light-primary shrink-0" aria-hidden="true">hub</span>
            </button>
          </div>

          <!-- Animated SVG Family-Tree Branches -->
          <svg viewBox="0 0 1200 72" preserveAspectRatio="none" class="hidden md:block w-full h-16 pointer-events-none" aria-hidden="true">
            <!-- Base Technical Lines -->
            <line x1="600" y1="0" x2="600" y2="34" stroke="#C8C6BE" stroke-width="2"></line>
            <line x1="190" y1="34" x2="1010" y2="34" stroke="#C8C6BE" stroke-width="2"></line>
            <line x1="190" y1="34" x2="190" y2="72" stroke="#C8C6BE" stroke-width="2"></line>
            <line x1="600" y1="34" x2="600" y2="72" stroke="#C8C6BE" stroke-width="2"></line>
            <line x1="1010" y1="34" x2="1010" y2="72" stroke="#C8C6BE" stroke-width="2"></line>

            <!-- Active Animated Flow Overlay Paths -->
            <path data-branch="hanoi" d="M 600 0 L 600 34 M 190 34 L 1010 34 M 190 34 L 190 72 M 600 34 L 600 72 M 1010 34 L 1010 72" stroke="#F26A38" stroke-width="2" fill="none" class="tree-branch anim-flow-line"></path>
            <path data-branch="bacninh" d="M 600 0 L 600 34 L 190 34 L 190 72" stroke="#F26A38" stroke-width="2.5" fill="none" class="tree-branch anim-flow-line hidden"></path>
            <path data-branch="haiphong" d="M 600 0 L 600 72" stroke="#F26A38" stroke-width="2.5" fill="none" class="tree-branch anim-flow-line hidden"></path>
            <path data-branch="hcm" d="M 600 0 L 600 34 L 1010 34 L 1010 72" stroke="#F26A38" stroke-width="2.5" fill="none" class="tree-branch anim-flow-line hidden"></path>

            <!-- Junction Nodes -->
            <circle cx="600" cy="34" r="4.5" fill="#F26A38"></circle>
            <circle cx="190" cy="34" r="3.5" fill="#171C1A"></circle>
            <circle cx="1010" cy="34" r="3.5" fill="#171C1A"></circle>
          </svg>

          <!-- 3 Child Branches: Bắc Ninh, Hải Phòng, Xưởng CNC Cao TP.HCM -->
          <div class="w-full grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mt-4 md:mt-0" role="tablist" aria-label="Sơ đồ cây các cơ sở sản xuất Hưng Việt">
            <button type="button" role="tab" aria-selected="false" data-plant="bacninh" class="plant-tab text-left p-5 rounded-sm bg-light-surface-container border border-steel-border hover:border-industrial-orange flex items-start justify-between gap-3 transition-all cursor-pointer">
              <div>
                <div class="flex items-center gap-2">
                  <span class="plant-dot w-2 h-2 rounded-full bg-steel-gray inline-block"></span>
                  <span class="plant-code font-mono text-label-sm text-light-primary font-semibold">PLANT 01 // BẮC NINH</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mt-1" data-design-text-token="headline-sm">Nhà máy Gia công CNC Hàng loạt</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-0.5" data-design-text-token="body-sm">KCN Quế Võ • 8.500 m² • 48 máy CNC</p>
              </div>
              <span class="plant-icon material-symbols-outlined text-title-md text-steel-gray shrink-0 mt-1" aria-hidden="true">precision_manufacturing</span>
            </button>

            <button type="button" role="tab" aria-selected="false" data-plant="haiphong" class="plant-tab text-left p-5 rounded-sm bg-light-surface-container border border-steel-border hover:border-industrial-orange flex items-start justify-between gap-3 transition-all cursor-pointer">
              <div>
                <div class="flex items-center gap-2">
                  <span class="plant-dot w-2 h-2 rounded-full bg-steel-gray inline-block"></span>
                  <span class="plant-code font-mono text-label-sm text-light-primary font-semibold">PLANT 02 // HẢI PHÒNG</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mt-1" data-design-text-token="headline-sm">Nhà máy Chế tạo Máy &amp; Robot</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-0.5" data-design-text-token="body-sm">KCN Tràng Duệ • 6.200 m² • Turnkey</p>
              </div>
              <span class="plant-icon material-symbols-outlined text-title-md text-steel-gray shrink-0 mt-1" aria-hidden="true">smart_toy</span>
            </button>

            <button type="button" role="tab" aria-selected="false" data-plant="hcm" class="plant-tab text-left p-5 rounded-sm bg-light-surface-container border border-steel-border hover:border-industrial-orange flex items-start justify-between gap-3 transition-all cursor-pointer">
              <div>
                <div class="flex items-center gap-2">
                  <span class="plant-dot w-2 h-2 rounded-full bg-steel-gray inline-block"></span>
                  <span class="plant-code font-mono text-label-sm text-light-primary font-semibold">PLANT 03 // KCN CAO TP.HCM</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mt-1" data-design-text-token="headline-sm">Xưởng Công nghệ cao &amp; CMM</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-0.5" data-design-text-token="body-sm">KCN Cao • 3.800 m² • Wire EDM &amp; CMM</p>
              </div>
              <span class="plant-icon material-symbols-outlined text-title-md text-steel-gray shrink-0 mt-1" aria-hidden="true">verified</span>
            </button>
          </div>
        </div>

        <!-- SELECTED FACILITY DETAIL & TECHNICAL BLUEPRINT LIVE FLOW (LIGHT SURFACE) -->
        <div class="mt-8 bg-white/90 border border-steel-border rounded-sm p-6 lg:p-8 shadow-sm relative">
          <!-- Technical Corner Ticks -->
          <span class="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-industrial-orange" aria-hidden="true"></span>
          <span class="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-industrial-orange" aria-hidden="true"></span>
          <span class="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-industrial-orange" aria-hidden="true"></span>
          <span class="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-industrial-orange" aria-hidden="true"></span>

          <!-- Detail Header + 4 Technical Specs -->
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-steel-border">
            <div>
              <div class="flex items-center gap-2.5">
                <span class="font-mono text-label-sm px-2 py-0.5 bg-industrial-orange text-graphite font-semibold rounded-sm">LIVE FLOW</span>
                <span id="plant-blueprint-tag" class="font-mono text-label-sm text-light-primary font-semibold" data-design-text-token="label-sm">HQ // ĐẦU NÃO HÀ NỘI</span>
              </div>
              <h3 id="plant-blueprint-title" class="font-headline font-bold text-headline-md text-graphite mt-1" data-design-text-token="headline-md">Trung tâm Điều hành MES/ERP, Thiết kế R&amp;D &amp; Kiểm soát Chuỗi cung ứng</h3>
            </div>
            <span id="plant-cert" class="font-mono text-label-sm px-3 py-1.5 bg-light-surface-container border border-steel-border rounded-sm text-graphite font-semibold shrink-0" data-design-text-token="label-sm">ISO 9001:2015 • IATF 16949</span>
          </div>

          <!-- 4 Structured Info Columns (Quy mô, Công việc, Tiêu chuẩn, Công suất) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-5 border-b border-steel-border">
            <div>
              <span class="font-mono text-label-sm text-light-primary block" data-design-text-token="label-sm">QUY MÔ &amp; ĐỊA ĐIỂM</span>
              <span id="plant-scale" class="font-body text-body-md text-graphite font-medium block mt-1" data-design-text-token="body-md">Văn phòng Kỹ thuật &amp; Trung tâm MES tại Hà Nội</span>
            </div>
            <div>
              <span class="font-mono text-label-sm text-light-primary block" data-design-text-token="label-sm">CÔNG VIỆC CHÍNH</span>
              <span id="plant-scope" class="font-body text-body-md text-graphite font-medium block mt-1" data-design-text-token="body-md">Tiếp nhận RFQ, thiết kế CAD/CAM &amp; điều phối 3 nhà máy</span>
            </div>
            <div>
              <span class="font-mono text-label-sm text-light-primary block" data-design-text-token="label-sm">TIÊU CHUẨN ÁP DỤNG</span>
              <span id="plant-std" class="font-body text-body-md text-graphite font-medium block mt-1" data-design-text-token="body-md">PPAP Lv.3, APQP, Truy xuất ERP/QR 10 năm</span>
            </div>
            <div>
              <span class="font-mono text-label-sm text-light-primary block" data-design-text-token="label-sm">NĂNG LỰC PHỤC VỤ</span>
              <span id="plant-output" class="font-body text-body-md text-graphite font-semibold tabular-nums block mt-1" data-design-text-token="body-md">120+ Đối tác FDI • Báo giá 24h</span>
            </div>
          </div>

          <!-- TECHNICAL BLUEPRINT ANIMATED SVG LIVE FLOW (4 UNIQUE SCHEMATICS) -->
          <div class="mt-5 bg-warm-ivory border border-steel-border rounded-sm p-4 lg:p-6 overflow-hidden">
            <!-- SVG 1: HÀ NỘI HQ (DEFAULT VISIBLE) -->
            <svg id="flow-svg-hanoi" viewBox="0 0 1120 210" class="plant-flow-svg w-full h-auto" role="img" aria-label="Bản vẽ kỹ thuật dòng chảy điều hành tại Đầu não Hà Nội">
              <!-- CAD Blueprint Grid -->
              <g stroke="#E2E0D6" stroke-width="0.8">
                <line x1="0" y1="52" x2="1120" y2="52"></line><line x1="0" y1="105" x2="1120" y2="105"></line><line x1="0" y1="158" x2="1120" y2="158"></line>
                <line x1="186" y1="0" x2="186" y2="210"></line><line x1="372" y1="0" x2="372" y2="210"></line><line x1="560" y1="0" x2="560" y2="210"></line><line x1="746" y1="0" x2="746" y2="210"></line><line x1="932" y1="0" x2="932" y2="210"></line>
              </g>
              <!-- Signal Flow Lines -->
              <path d="M 225 105 L 415 105" stroke="#C8C6BE" stroke-width="3" fill="none"></path>
              <path d="M 225 105 L 415 105" stroke="#F26A38" stroke-width="2" fill="none" class="anim-flow-line"></path>
              <path d="M 675 105 L 780 105 L 780 42 L 860 42" stroke="#F26A38" stroke-width="2" fill="none" class="anim-flow-line"></path>
              <path d="M 675 105 L 860 105" stroke="#F26A38" stroke-width="2" fill="none" class="anim-flow-line"></path>
              <path d="M 675 105 L 780 105 L 780 168 L 860 168" stroke="#F26A38" stroke-width="2" fill="none" class="anim-flow-line"></path>

              <!-- Stage 1: CAD 3D / RFQ Wireframe -->
              <g transform="translate(30, 48)">
                <rect x="0" y="0" width="195" height="114" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.5"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">01 // RFQ &amp; CAD 3D</text>
                <!-- Isometric Part Wireframe -->
                <polygon points="36,78 74,56 112,78 74,100" fill="none" stroke="#171C1A" stroke-width="1.4"></polygon>
                <polygon points="36,54 74,32 112,54 74,76" fill="#F1F0EA" stroke="#171C1A" stroke-width="1.4"></polygon>
                <line x1="36" y1="54" x2="36" y2="78" stroke="#171C1A" stroke-width="1.4"></line>
                <line x1="112" y1="54" x2="112" y2="78" stroke="#171C1A" stroke-width="1.4"></line>
                <line x1="74" y1="76" x2="74" y2="100" stroke="#F26A38" stroke-width="1.5"></line>
                <text x="124" y="64" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9">STEP/IGES</text>
                <text x="124" y="80" fill="#5A635E" font-family="JetBrains Mono, monospace" font-size="9">DFM 24H</text>
              </g>

              <!-- Stage 2: Central MES / ERP Core -->
              <g transform="translate(415, 36)">
                <rect x="0" y="0" width="260" height="138" fill="#FFFFFF" stroke="#F26A38" stroke-width="2"></rect>
                <text x="14" y="22" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">02 // MES &amp; R&amp;D CORE</text>
                <g transform="translate(76, 82)">
                  <g class="anim-spin-cw">
                    <circle cx="0" cy="0" r="34" fill="none" stroke="#171C1A" stroke-width="4" stroke-dasharray="10 6"></circle>
                    <circle cx="0" cy="0" r="24" fill="none" stroke="#F26A38" stroke-width="1.5"></circle>
                  </g>
                  <circle cx="0" cy="0" r="8" fill="#F26A38"></circle>
                </g>
                <text x="128" y="68" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="600">ERP / MES Server</text>
                <text x="128" y="88" fill="#5A635E" font-family="IBM Plex Sans, sans-serif" font-size="11">Lập trình NX CAM</text>
                <text x="128" y="106" fill="#5A635E" font-family="IBM Plex Sans, sans-serif" font-size="11">Kiểm duyệt PPAP</text>
              </g>

              <!-- Stage 3: 3-Plant Dispatch Targets -->
              <g transform="translate(860, 18)">
                <rect x="0" y="0" width="228" height="46" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <circle cx="18" cy="23" r="4.5" fill="#F26A38"></circle>
                <text x="32" y="27" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="600">PLANT 01: Bắc Ninh (CNC)</text>
              </g>
              <g transform="translate(860, 82)">
                <rect x="0" y="0" width="228" height="46" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <circle cx="18" cy="23" r="4.5" fill="#F26A38"></circle>
                <text x="32" y="27" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="600">PLANT 02: Hải Phòng (Máy)</text>
              </g>
              <g transform="translate(860, 146)">
                <rect x="0" y="0" width="228" height="46" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <circle cx="18" cy="23" r="4.5" fill="#F26A38"></circle>
                <text x="32" y="27" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="600">PLANT 03: KCN Cao TP.HCM</text>
              </g>
            </svg>

            <!-- SVG 2: BẮC NINH (CNC MASS PRODUCTION) -->
            <svg id="flow-svg-bacninh" viewBox="0 0 1120 210" class="plant-flow-svg hidden w-full h-auto" role="img" aria-label="Bản vẽ kỹ thuật dây chuyền gia công CNC tại Nhà máy Bắc Ninh">
              <g stroke="#E2E0D6" stroke-width="0.8">
                <line x1="0" y1="52" x2="1120" y2="52"></line><line x1="0" y1="105" x2="1120" y2="105"></line><line x1="0" y1="158" x2="1120" y2="158"></line>
                <line x1="280" y1="0" x2="280" y2="210"></line><line x1="560" y1="0" x2="560" y2="210"></line><line x1="840" y1="0" x2="840" y2="210"></line>
              </g>
              <line x1="220" y1="105" x2="320" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>
              <line x1="540" y1="105" x2="640" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>
              <line x1="840" y1="105" x2="920" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>

              <!-- Step 1: Bar Feeder & OES -->
              <g transform="translate(24, 46)">
                <rect x="0" y="0" width="196" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">01 // PHÔI &amp; OES</text>
                <g class="anim-swiss-feed">
                  <rect x="20" y="54" width="110" height="18" fill="#E6E4DC" stroke="#171C1A" stroke-width="1.3"></rect>
                </g>
                <text x="14" y="98" fill="#5A635E" font-family="IBM Plex Sans, sans-serif" font-size="11">Cấp phôi tự động Bar Feeder</text>
              </g>

              <!-- Step 2: 5-Axis CNC Spindle -->
              <g transform="translate(320, 32)">
                <rect x="0" y="0" width="220" height="146" fill="#FFFFFF" stroke="#F26A38" stroke-width="2"></rect>
                <text x="14" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">02 // 5-AXIS CNC BAY</text>
                <rect x="44" y="114" width="132" height="14" fill="#E6E4DC" stroke="#171C1A" stroke-width="1.2"></rect>
                <g transform="translate(40, 12)">
                  <g class="anim-spindle-tilt">
                    <rect x="58" y="24" width="24" height="44" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                    <polygon points="66,68 74,68 71,92 69,92" fill="#F26A38"></polygon>
                  </g>
                </g>
                <text x="14" y="102" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9">24.000 RPM</text>
              </g>

              <!-- Step 3: In-line CMM Check -->
              <g transform="translate(640, 46)">
                <rect x="0" y="0" width="200" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">03 // QA CMM 3D</text>
                <line x1="24" y1="86" x2="176" y2="86" stroke="#171C1A" stroke-width="1.5"></line>
                <line x1="100" y1="44" x2="100" y2="82" stroke="#171C1A" stroke-width="1.4"></line>
                <circle cx="100" cy="82" r="4.5" fill="#F26A38"></circle>
                <text x="14" y="104" fill="#5A635E" font-family="JetBrains Mono, monospace" font-size="10">TOL: ±0.003 mm</text>
              </g>

              <!-- Step 4: JIT Dispatch -->
              <g transform="translate(920, 46)">
                <rect x="0" y="0" width="176" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">04 // JIT KCN</text>
                <text x="14" y="60" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="13" font-weight="600">120.000+ pcs</text>
                <text x="14" y="80" fill="#5A635E" font-family="IBM Plex Sans, sans-serif" font-size="11">Giao hàng OTD 99.4%</text>
                <rect x="14" y="92" width="148" height="10" fill="#F26A38" opacity="0.2"></rect>
              </g>
            </svg>

            <!-- SVG 3: HẢI PHÒNG (MACHINE BUILDING & ROBOT CELL) -->
            <svg id="flow-svg-haiphong" viewBox="0 0 1120 210" class="plant-flow-svg hidden w-full h-auto" role="img" aria-label="Bản vẽ kỹ thuật dây chuyền chế tạo máy và robot tại Hải Phòng">
              <g stroke="#E2E0D6" stroke-width="0.8">
                <line x1="0" y1="52" x2="1120" y2="52"></line><line x1="0" y1="105" x2="1120" y2="105"></line><line x1="0" y1="158" x2="1120" y2="158"></line>
                <line x1="280" y1="0" x2="280" y2="210"></line><line x1="560" y1="0" x2="560" y2="210"></line><line x1="840" y1="0" x2="840" y2="210"></line>
              </g>
              <line x1="220" y1="105" x2="320" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>
              <line x1="560" y1="105" x2="660" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>
              <line x1="860" y1="105" x2="930" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>

              <!-- Step 1: 15T Gantry & Steel Frame -->
              <g transform="translate(24, 46)">
                <rect x="0" y="0" width="196" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">01 // KẾT CẤU 15T</text>
                <rect x="28" y="42" width="140" height="50" fill="none" stroke="#171C1A" stroke-width="1.5"></rect>
                <line x1="28" y1="42" x2="168" y2="92" stroke="#87918A" stroke-width="1"></line>
                <line x1="168" y1="42" x2="28" y2="92" stroke="#87918A" stroke-width="1"></line>
              </g>

              <!-- Step 2: Robot Cell Integration -->
              <g transform="translate(320, 32)">
                <rect x="0" y="0" width="240" height="146" fill="#FFFFFF" stroke="#F26A38" stroke-width="2"></rect>
                <text x="14" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">02 // ROBOT &amp; PLC CELL</text>
                <!-- Articulated Robot Schematic -->
                <rect x="44" y="114" width="60" height="14" fill="#171C1A"></rect>
                <line x1="74" y1="114" x2="104" y2="66" stroke="#171C1A" stroke-width="4"></line>
                <line x1="104" y1="66" x2="164" y2="74" stroke="#F26A38" stroke-width="3.5"></line>
                <circle cx="104" cy="66" r="6" fill="#FFFFFF" stroke="#F26A38" stroke-width="2"></circle>
                <g transform="translate(184, 92)">
                  <g class="anim-spin-cw-fast">
                    <circle cx="0" cy="0" r="18" fill="none" stroke="#171C1A" stroke-width="3" stroke-dasharray="6 4"></circle>
                  </g>
                  <circle cx="0" cy="0" r="5" fill="#F26A38"></circle>
                </g>
              </g>

              <!-- Step 3: FAT / SAT -->
              <g transform="translate(660, 46)">
                <rect x="0" y="0" width="200" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">03 // FAT / SAT TEST</text>
                <text x="14" y="60" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="600">Chạy thử tải 72h</text>
                <text x="14" y="82" fill="#5A635E" font-family="JetBrains Mono, monospace" font-size="10">CE • ISO 12100</text>
              </g>

              <!-- Step 4: Turnkey -->
              <g transform="translate(930, 46)">
                <rect x="0" y="0" width="166" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">04 // TURNKEY</text>
                <text x="14" y="60" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="13" font-weight="600">35+ Dây chuyền</text>
                <text x="14" y="80" fill="#5A635E" font-family="IBM Plex Sans, sans-serif" font-size="11">Lắp đặt toàn quốc</text>
              </g>
            </svg>

            <!-- SVG 4: KCN CAO TP.HCM (WIRE EDM & CMM CLEANROOM) -->
            <svg id="flow-svg-hcm" viewBox="0 0 1120 210" class="plant-flow-svg hidden w-full h-auto" role="img" aria-label="Bản vẽ kỹ thuật xưởng công nghệ cao và phòng sạch CMM tại TP.HCM">
              <g stroke="#E2E0D6" stroke-width="0.8">
                <line x1="0" y1="52" x2="1120" y2="52"></line><line x1="0" y1="105" x2="1120" y2="105"></line><line x1="0" y1="158" x2="1120" y2="158"></line>
                <line x1="280" y1="0" x2="280" y2="210"></line><line x1="560" y1="0" x2="560" y2="210"></line><line x1="840" y1="0" x2="840" y2="210"></line>
              </g>
              <line x1="220" y1="105" x2="320" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>
              <line x1="560" y1="105" x2="660" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>
              <line x1="860" y1="105" x2="930" y2="105" stroke="#F26A38" stroke-width="2.2" class="anim-flow-line"></line>

              <!-- Step 1: Tool Steel & Heat Treatment -->
              <g transform="translate(24, 46)">
                <rect x="0" y="0" width="196" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">01 // SKD11 • CARBIDE</text>
                <rect x="34" y="48" width="128" height="38" fill="#F1F0EA" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="52" y="71" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="10">58–62 HRC</text>
              </g>

              <!-- Step 2: Sodick Wire EDM -->
              <g transform="translate(320, 32)">
                <rect x="0" y="0" width="240" height="146" fill="#FFFFFF" stroke="#F26A38" stroke-width="2"></rect>
                <text x="14" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">02 // WIRE EDM SODICK</text>
                <rect x="44" y="96" width="152" height="32" fill="#F1F0EA" stroke="#171C1A" stroke-width="1.2"></rect>
                <g class="anim-edm-head">
                  <rect x="108" y="34" width="24" height="24" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.3"></rect>
                </g>
                <line x1="120" y1="58" x2="120" y2="128" stroke="#F26A38" stroke-width="2"></line>
                <circle cx="120" cy="96" r="7" fill="#F26A38" opacity="0.55" class="anim-edm-spark"></circle>
                <circle cx="120" cy="96" r="3" fill="#171C1A"></circle>
              </g>

              <!-- Step 3: Cleanroom CMM 20°C -->
              <g transform="translate(660, 46)">
                <rect x="0" y="0" width="200" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">03 // CMM 20°C ± 1°C</text>
                <text x="14" y="60" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="600">Đo biên dạng ±0.002</text>
                <text x="14" y="82" fill="#5A635E" font-family="JetBrains Mono, monospace" font-size="10">Ra 0.15 µm • PPAP</text>
              </g>

              <!-- Step 4: High-Tech Park Dispatch -->
              <g transform="translate(930, 46)">
                <rect x="0" y="0" width="166" height="118" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                <text x="12" y="20" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">04 // KCN NAM</text>
                <text x="14" y="60" fill="#171C1A" font-family="IBM Plex Sans, sans-serif" font-size="13" font-weight="600">450+ Bộ/tháng</text>
                <text x="14" y="80" fill="#5A635E" font-family="IBM Plex Sans, sans-serif" font-size="11">Đồ gá &amp; Khuôn FDI</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. MACHINE PARK & PRECISION EQUIPMENT (GRAPHITE) -->
    <section id="he-thong-may" class="relative bg-graphite text-warm-ivory py-section-mobile lg:py-20 border-b border-steel-border-dark overflow-hidden">
      <div class="absolute inset-0 z-0 blueprint-grid-dark pointer-events-none" aria-hidden="true"></div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <!-- Heading + Filter Tabs Below With Icons -->
        <div class="flex flex-col gap-6 mb-10">
          <div class="max-w-2xl">
            <div class="flex items-center gap-2.5 mb-2">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">EQUIPMENT LIST // B2B AUDIT READY</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-warm-ivory text-balance" data-design-text-token="display-md">
              Hệ thống máy móc <span class="text-dark-primary">chính xác cao.</span>
            </h2>
          </div>

          <!-- Filter Tabs Row Below Heading -->
          <div class="flex flex-wrap items-center gap-2.5" role="group" aria-label="Lọc nhóm thiết bị">
            <button type="button" data-mfilter="all" class="mach-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-industrial-orange text-graphite font-mono text-label-sm font-semibold transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">apps</span>
              <span>Tất cả (06)</span>
            </button>
            <button type="button" data-mfilter="5axis" class="mach-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-graphite-elevated border border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory font-mono text-label-sm transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">precision_manufacturing</span>
              <span>CNC 5 Trục</span>
            </button>
            <button type="button" data-mfilter="swiss" class="mach-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-graphite-elevated border border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory font-mono text-label-sm transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">settings</span>
              <span>Tiện Swiss</span>
            </button>
            <button type="button" data-mfilter="edm" class="mach-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-graphite-elevated border border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory font-mono text-label-sm transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">bolt</span>
              <span>Wire EDM &amp; Mài</span>
            </button>
            <button type="button" data-mfilter="cmm" class="mach-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-graphite-elevated border border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory font-mono text-label-sm transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">straighten</span>
              <span>Đo CMM 3D</span>
            </button>
          </div>
        </div>

        <!-- Full-Width 2-Column Machine Cards Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-y-9 lg:gap-x-14 max-w-[1220px] pl-2 pt-2">

          <!-- CARD 1: DMG MORI 5-AXIS -->
          <article data-mcat="5axis" class="mach-card group relative overflow-visible">
            <!-- Top-Left Half-Visible Solid White Gear (Rotates on Card Hover) -->
            <svg viewBox="0 0 24 24" aria-hidden="true" class="mach-card-gear absolute -top-5 -left-5 w-12 h-12 z-0 pointer-events-none transition-transform duration-700 ease-out group-hover:rotate-180">
              <path fill="#FFFFFF" d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z"></path>
            </svg>

            <div class="relative z-10 flex flex-col sm:flex-row bg-white text-graphite border border-steel-border rounded-sm overflow-hidden shadow-2xl group-hover:border-industrial-orange h-full">
              <!-- Left Real Photo -->
              <div class="relative sm:w-40 md:w-44 shrink-0 h-48 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mach-card-photo">
                <img src="/assets/imgs/equipment_01_dmg_mori_dmu_5_axis.webp" alt="Máy phay CNC 5 trục DMG Mori DMU 50 / DMU 75 monoBLOCK" class="mach-card-img w-full h-full object-cover transition-transform duration-500 ease-out">
              </div>

              <!-- Right White Panel with Machine Blueprint SVG Background -->
              <div class="relative flex-1 p-5 flex flex-col justify-between gap-4 overflow-hidden bg-white">
                <!-- Technical Blueprint Watermark: 5-Axis Portal Spindle -->
                <svg viewBox="0 0 220 150" aria-hidden="true" class="absolute -right-2 -bottom-2 w-44 h-32 opacity-[0.07] pointer-events-none select-none text-graphite">
                  <g fill="none" stroke="currentColor" stroke-width="1.6">
                    <rect x="20" y="118" width="180" height="16"></rect>
                    <line x1="42" y1="24" x2="42" y2="118"></line>
                    <line x1="178" y1="24" x2="178" y2="118"></line>
                    <rect x="30" y="14" width="160" height="14"></rect>
                    <rect x="92" y="28" width="36" height="44"></rect>
                    <polygon points="104,72 116,72 112,98 108,98"></polygon>
                    <ellipse cx="110" cy="108" rx="34" ry="8"></ellipse>
                    <line x1="15" y1="108" x2="205" y2="108" stroke-dasharray="4 4"></line>
                    <line x1="110" y1="6" x2="110" y2="140" stroke-dasharray="4 4"></line>
                  </g>
                </svg>

                <div class="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">DMG MORI • GERMANY / JAPAN</span>
                    <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">DMU 50 / DMU 75 monoBLOCK</h3>
                  </div>
                  <span class="font-mono text-label-sm px-2.5 py-1 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold tabular-nums shrink-0">12 MÁY</span>
                </div>

                <div class="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-steel-border text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">HÀNH TRÌNH X/Y/Z</span>
                    <span class="text-graphite font-semibold tabular-nums">750 × 650 × 560 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">DUNG SAI LẶP LẠI</span>
                    <span class="text-light-primary font-semibold tabular-nums">±0.003 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">TRỤC CHÍNH</span>
                    <span class="text-graphite font-semibold tabular-nums">20.000 RPM • HSK-A63</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ỨNG DỤNG</span>
                    <span class="text-graphite font-semibold">Cánh tuabin, vỏ quang học</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- CARD 2: MAZAK VARIAXIS -->
          <article data-mcat="5axis" class="mach-card group relative overflow-visible">
            <svg viewBox="0 0 24 24" aria-hidden="true" class="mach-card-gear absolute -top-5 -left-5 w-12 h-12 z-0 pointer-events-none transition-transform duration-700 ease-out group-hover:rotate-180">
              <path fill="#FFFFFF" d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z"></path>
            </svg>

            <div class="relative z-10 flex flex-col sm:flex-row bg-white text-graphite border border-steel-border rounded-sm overflow-hidden shadow-2xl group-hover:border-industrial-orange h-full">
              <div class="relative sm:w-40 md:w-44 shrink-0 h-48 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mach-card-photo">
                <img src="/assets/imgs/equipment_02_mazak_variaxis_5_axis.webp" alt="Máy gia công 5 trục đồng thời Mazak VARIAXIS i-700" class="mach-card-img w-full h-full object-cover transition-transform duration-500 ease-out">
              </div>

              <div class="relative flex-1 p-5 flex flex-col justify-between gap-4 overflow-hidden bg-white">
                <!-- Technical Blueprint Watermark: 5-Axis Tilting Trunnion -->
                <svg viewBox="0 0 220 150" aria-hidden="true" class="absolute -right-2 -bottom-2 w-44 h-32 opacity-[0.07] pointer-events-none select-none text-graphite">
                  <g fill="none" stroke="currentColor" stroke-width="1.6">
                    <path d="M 40 120 A 70 70 0 0 1 180 120"></path>
                    <rect x="70" y="96" width="80" height="24"></rect>
                    <circle cx="110" cy="108" r="10"></circle>
                    <rect x="94" y="18" width="32" height="46" transform="rotate(-12 110 40)"></rect>
                    <line x1="110" y1="64" x2="104" y2="88"></line>
                    <circle cx="110" cy="108" r="46" stroke-dasharray="5 4"></circle>
                  </g>
                </svg>

                <div class="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">YAMAZAKI MAZAK • JAPAN</span>
                    <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">VARIAXIS i-700 / i-800</h3>
                  </div>
                  <span class="font-mono text-label-sm px-2.5 py-1 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold tabular-nums shrink-0">08 MÁY</span>
                </div>

                <div class="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-steel-border text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐƯỜNG KÍNH BÀN</span>
                    <span class="text-graphite font-semibold tabular-nums">Ø850 × 550 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">DUNG SAI LẶP LẠI</span>
                    <span class="text-light-primary font-semibold tabular-nums">±0.004 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">GÓC NGHIÊNG A/C</span>
                    <span class="text-graphite font-semibold tabular-nums">-120° ~ +30° / 360°</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ỨNG DỤNG</span>
                    <span class="text-graphite font-semibold">Khuôn hợp kim, block bơm</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- CARD 3: CITIZEN SWISS-TYPE -->
          <article data-mcat="swiss" class="mach-card group relative overflow-visible">
            <svg viewBox="0 0 24 24" aria-hidden="true" class="mach-card-gear absolute -top-5 -left-5 w-12 h-12 z-0 pointer-events-none transition-transform duration-700 ease-out group-hover:rotate-180">
              <path fill="#FFFFFF" d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z"></path>
            </svg>

            <div class="relative z-10 flex flex-col sm:flex-row bg-white text-graphite border border-steel-border rounded-sm overflow-hidden shadow-2xl group-hover:border-industrial-orange h-full">
              <div class="relative sm:w-40 md:w-44 shrink-0 h-48 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mach-card-photo">
                <img src="/assets/imgs/equipment_03_citizen_cincom_swiss_type.webp" alt="Máy tiện tự động Swiss-Type Citizen Cincom L20 / M32" class="mach-card-img w-full h-full object-cover transition-transform duration-500 ease-out">
              </div>

              <div class="relative flex-1 p-5 flex flex-col justify-between gap-4 overflow-hidden bg-white">
                <!-- Technical Blueprint Watermark: Swiss-Type Guide Bushing & Turret -->
                <svg viewBox="0 0 220 150" aria-hidden="true" class="absolute -right-2 -bottom-2 w-44 h-32 opacity-[0.07] pointer-events-none select-none text-graphite">
                  <g fill="none" stroke="currentColor" stroke-width="1.6">
                    <rect x="18" y="48" width="48" height="58"></rect>
                    <rect x="66" y="60" width="16" height="34"></rect>
                    <rect x="10" y="70" width="136" height="14"></rect>
                    <line x1="6" y1="77" x2="210" y2="77" stroke-dasharray="5 4"></line>
                    <circle cx="164" cy="40" r="22"></circle>
                    <circle cx="164" cy="40" r="9"></circle>
                    <polygon points="148,64 156,64 152,76"></polygon>
                  </g>
                </svg>

                <div class="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">CITIZEN • SWISS-TYPE</span>
                    <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Cincom L20 / M32 VIII</h3>
                  </div>
                  <span class="font-mono text-label-sm px-2.5 py-1 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold tabular-nums shrink-0">22 MÁY</span>
                </div>

                <div class="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-steel-border text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐƯỜNG KÍNH PHÔI</span>
                    <span class="text-graphite font-semibold tabular-nums">Ø2 – Ø32 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">DUNG SAI LẶP LẠI</span>
                    <span class="text-light-primary font-semibold tabular-nums">±0.002 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">CẤP PHÔI TỰ ĐỘNG</span>
                    <span class="text-graphite font-semibold">Bar Feeder 24/7</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ỨNG DỤNG</span>
                    <span class="text-graphite font-semibold">Trục vi mô, chốt y tế</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- CARD 4: SODICK WIRE EDM -->
          <article data-mcat="edm" class="mach-card group relative overflow-visible">
            <svg viewBox="0 0 24 24" aria-hidden="true" class="mach-card-gear absolute -top-5 -left-5 w-12 h-12 z-0 pointer-events-none transition-transform duration-700 ease-out group-hover:rotate-180">
              <path fill="#FFFFFF" d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z"></path>
            </svg>

            <div class="relative z-10 flex flex-col sm:flex-row bg-white text-graphite border border-steel-border rounded-sm overflow-hidden shadow-2xl group-hover:border-industrial-orange h-full">
              <div class="relative sm:w-40 md:w-44 shrink-0 h-48 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mach-card-photo">
                <img src="/assets/imgs/equipment_04_sodick_wire_edm.webp" alt="Máy cắt dây xung điện Sodick ALN600G Wire EDM" class="mach-card-img w-full h-full object-cover transition-transform duration-500 ease-out">
              </div>

              <div class="relative flex-1 p-5 flex flex-col justify-between gap-4 overflow-hidden bg-white">
                <!-- Technical Blueprint Watermark: Wire EDM Tank & Electrode -->
                <svg viewBox="0 0 220 150" aria-hidden="true" class="absolute -right-2 -bottom-2 w-44 h-32 opacity-[0.07] pointer-events-none select-none text-graphite">
                  <g fill="none" stroke="currentColor" stroke-width="1.6">
                    <rect x="24" y="88" width="172" height="44"></rect>
                    <rect x="58" y="98" width="104" height="22"></rect>
                    <rect x="98" y="16" width="24" height="26"></rect>
                    <rect x="102" y="124" width="16" height="12"></rect>
                    <line x1="110" y1="42" x2="110" y2="124"></line>
                    <circle cx="110" cy="98" r="8" stroke-dasharray="3 2"></circle>
                  </g>
                </svg>

                <div class="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">SODICK • LINEAR MOTOR</span>
                    <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Sodick ALN600G Wire EDM</h3>
                  </div>
                  <span class="font-mono text-label-sm px-2.5 py-1 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold tabular-nums shrink-0">10 MÁY</span>
                </div>

                <div class="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-steel-border text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">HÀNH TRÌNH CẮT</span>
                    <span class="text-graphite font-semibold tabular-nums">600 × 400 × 350 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐỘ CHÍNH XÁC</span>
                    <span class="text-light-primary font-semibold tabular-nums">±0.002 mm • Ra 0.15</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">DÂY CẮT ĐỒNG</span>
                    <span class="text-graphite font-semibold tabular-nums">Ø0.10 – Ø0.25 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ỨNG DỤNG</span>
                    <span class="text-graphite font-semibold">Chày cối SKD11, biên dạng</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- CARD 5: MITUTOYO CMM 3D -->
          <article data-mcat="cmm" class="mach-card group relative overflow-visible">
            <svg viewBox="0 0 24 24" aria-hidden="true" class="mach-card-gear absolute -top-5 -left-5 w-12 h-12 z-0 pointer-events-none transition-transform duration-700 ease-out group-hover:rotate-180">
              <path fill="#FFFFFF" d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z"></path>
            </svg>

            <div class="relative z-10 flex flex-col sm:flex-row bg-white text-graphite border border-steel-border rounded-sm overflow-hidden shadow-2xl group-hover:border-industrial-orange h-full">
              <div class="relative sm:w-40 md:w-44 shrink-0 h-48 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mach-card-photo">
                <img src="/assets/imgs/equipment_05_mitutoyo_cmm_3d_lab.webp" alt="Phòng đo kiểm chuẩn Mitutoyo CRYSTA-Apex S 9168 CMM 3D" class="mach-card-img w-full h-full object-cover transition-transform duration-500 ease-out">
              </div>

              <div class="relative flex-1 p-5 flex flex-col justify-between gap-4 overflow-hidden bg-white">
                <!-- Technical Blueprint Watermark: CMM Bridge & Probe -->
                <svg viewBox="0 0 220 150" aria-hidden="true" class="absolute -right-2 -bottom-2 w-44 h-32 opacity-[0.07] pointer-events-none select-none text-graphite">
                  <g fill="none" stroke="currentColor" stroke-width="1.6">
                    <rect x="20" y="118" width="180" height="14"></rect>
                    <path d="M 52 118 L 52 96 L 94 96 L 94 82 L 138 82 L 138 102 L 172 102 L 172 118 Z"></path>
                    <rect x="102" y="16" width="22" height="14"></rect>
                    <rect x="109" y="30" width="8" height="42"></rect>
                    <circle cx="113" cy="78" r="4"></circle>
                    <line x1="20" y1="78" x2="200" y2="78" stroke-dasharray="4 4"></line>
                  </g>
                </svg>

                <div class="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">MITUTOYO • METROLOGY</span>
                    <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">CRYSTA-Apex S 9168 CMM 3D</h3>
                  </div>
                  <span class="font-mono text-label-sm px-2.5 py-1 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold tabular-nums shrink-0">04 MÁY</span>
                </div>

                <div class="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-steel-border text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">PHẠM VI ĐO 3D</span>
                    <span class="text-graphite font-semibold tabular-nums">900 × 1600 × 800 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">SAI SỐ ĐO LƯỜNG</span>
                    <span class="text-light-primary font-semibold tabular-nums">1.7 + 3L/1000 µm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐIỀU KIỆN PHÒNG</span>
                    <span class="text-graphite font-semibold tabular-nums">20°C ± 0.5°C • ISO 17025</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ỨNG DỤNG</span>
                    <span class="text-graphite font-semibold">Đo GD&amp;T, xuất MCOSMOS</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- CARD 6: FANUC ROBOT CELL -->
          <article data-mcat="5axis" class="mach-card group relative overflow-visible">
            <svg viewBox="0 0 24 24" aria-hidden="true" class="mach-card-gear absolute -top-5 -left-5 w-12 h-12 z-0 pointer-events-none transition-transform duration-700 ease-out group-hover:rotate-180">
              <path fill="#FFFFFF" d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z"></path>
            </svg>

            <div class="relative z-10 flex flex-col sm:flex-row bg-white text-graphite border border-steel-border rounded-sm overflow-hidden shadow-2xl group-hover:border-industrial-orange h-full">
              <div class="relative sm:w-40 md:w-44 shrink-0 h-48 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mach-card-photo">
                <img src="/assets/imgs/equipment_06_fanuc_robot_cell.webp" alt="Cánh tay robot tự động hóa Fanuc R-2000iC Robot Cell" class="mach-card-img w-full h-full object-cover transition-transform duration-500 ease-out">
              </div>

              <div class="relative flex-1 p-5 flex flex-col justify-between gap-4 overflow-hidden bg-white">
                <!-- Technical Blueprint Watermark: 6-Axis Articulated Robot Arm -->
                <svg viewBox="0 0 220 150" aria-hidden="true" class="absolute -right-2 -bottom-2 w-44 h-32 opacity-[0.07] pointer-events-none select-none text-graphite">
                  <g fill="none" stroke="currentColor" stroke-width="1.6">
                    <rect x="44" y="114" width="44" height="18"></rect>
                    <circle cx="66" cy="96" r="10"></circle>
                    <line x1="66" y1="86" x2="96" y2="38"></line>
                    <circle cx="96" cy="38" r="8"></circle>
                    <line x1="104" y1="38" x2="158" y2="54"></line>
                    <circle cx="158" cy="54" r="6"></circle>
                    <path d="M 164 54 L 180 48 M 164 54 L 180 62"></path>
                    <circle cx="66" cy="96" r="60" stroke-dasharray="4 4"></circle>
                  </g>
                </svg>

                <div class="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">FANUC • AUTOMATION CELL</span>
                    <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Fanuc R-2000iC Robot Cell</h3>
                  </div>
                  <span class="font-mono text-label-sm px-2.5 py-1 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold tabular-nums shrink-0">18 TRẠM</span>
                </div>

                <div class="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-steel-border text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">TẦM VỚI / TẢI TRỌNG</span>
                    <span class="text-graphite font-semibold tabular-nums">2.655 mm • 165 kg</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐỘ LẶP LẠI</span>
                    <span class="text-light-primary font-semibold tabular-nums">±0.02 mm</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">VẬN HÀNH</span>
                    <span class="text-graphite font-semibold">Cấp phôi CNC 24/7</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-light-on-surface-variant block">ỨNG DỤNG</span>
                    <span class="text-graphite font-semibold">Hàn, gắp pallet tự động</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

        </div>
      </div>
    </section>

    <!-- 3. QUALITY ASSURANCE & ANIMATED CMM METROLOGY LOOP (50/50 SPLIT) -->
    <section id="kiem-dinh" class="relative bg-warm-ivory text-graphite border-b border-steel-border overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-2 min-h-[512px]">
        <!-- Left 1/2 Width (Dark Graphite): Calibrated Animated SVG CMM Metrology Lab -->
        <div class="relative bg-graphite text-warm-ivory p-6 sm:p-10 lg:p-12 flex flex-col justify-center blueprint-grid-dark border-b lg:border-b-0 lg:border-r border-steel-border-dark">
          <div class="max-w-[600px] w-full mx-auto bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm p-5 sm:p-6 shadow-2xl">
            <div class="flex items-center justify-between border-b border-steel-border-dark pb-3 mb-4">
              <span class="font-mono text-label-sm text-dark-primary" data-design-text-token="label-sm">CMM METROLOGY LAB // 20°C ± 1°C</span>
              <span class="font-mono text-label-sm text-warm-ivory tabular-nums" data-design-text-token="label-sm">CPK ≥ 1.67</span>
            </div>

            <div class="bg-graphite border border-steel-border-dark rounded-sm p-4 overflow-hidden">
              <svg viewBox="0 0 440 230" class="w-full h-auto" role="img" aria-label="Mô phỏng đầu đo CMM 3D kiểm tra biên dạng chi tiết chính xác">
                <!-- Blueprint Background Grid -->
                <g stroke="#2E3530" stroke-width="0.7">
                  <line x1="0" y1="60" x2="440" y2="60"></line>
                  <line x1="0" y1="120" x2="440" y2="120"></line>
                  <line x1="0" y1="180" x2="440" y2="180"></line>
                  <line x1="110" y1="0" x2="110" y2="230"></line>
                  <line x1="220" y1="0" x2="220" y2="230"></line>
                  <line x1="330" y1="0" x2="330" y2="230"></line>
                </g>

                <!-- Overhead Fixed Gantry Rail -->
                <rect x="44" y="22" width="352" height="10" rx="1" fill="#202622" stroke="#87918A" stroke-width="1"></rect>
                <line x1="44" y1="22" x2="396" y2="22" stroke="#F1F0EA" stroke-width="1"></line>

                <!-- Granite Surface Plate & Datum -->
                <rect x="24" y="196" width="392" height="18" rx="1" fill="#171C1A" stroke="#87918A" stroke-width="1.2"></rect>
                <line x1="24" y1="196" x2="416" y2="196" stroke="#F26A38" stroke-width="1.6"></line>

                <!-- Calibrated Stepped Workpiece Under Inspection -->
                <path d="M 76 196 L 76 162 L 128 162 L 128 148 L 196 148 L 196 166 L 260 166 L 260 142 L 328 142 L 328 164 L 364 164 L 364 196 Z" fill="#2A312C" stroke="#F1F0EA" stroke-width="1.4"></path>
                <!-- Datum Crosshair on Part -->
                <line x1="76" y1="196" x2="76" y2="206" stroke="#F26A38" stroke-width="1"></line>
                <line x1="364" y1="196" x2="364" y2="206" stroke="#F26A38" stroke-width="1"></line>

                <!-- Animated CMM X-Bridge + Optical Laser Scanner Head -->
                <defs>
                  <linearGradient id="cmm-laser-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#F26A38" stop-opacity="0.72"></stop>
                    <stop offset="65%" stop-color="#34D399" stop-opacity="0.32"></stop>
                    <stop offset="100%" stop-color="#34D399" stop-opacity="0.06"></stop>
                  </linearGradient>
                </defs>
                <g class="anim-cmm-bridge">
                  <!-- Vertical Gantry Columns -->
                  <rect x="86" y="18" width="24" height="178" fill="none" stroke="#454C47" stroke-width="1" stroke-dasharray="3 3"></rect>
                  <rect x="80" y="16" width="36" height="16" rx="1" fill="#202622" stroke="#F1F0EA" stroke-width="1.2"></rect>
                  <!-- Fixed Laser Scanner Carriage -->
                  <rect x="93" y="32" width="10" height="20" fill="#87918A"></rect>
                  <rect x="80" y="52" width="36" height="22" rx="2" fill="#202622" stroke="#F1F0EA" stroke-width="1.3"></rect>
                  <!-- Dual Optical Emitter Lenses -->
                  <circle cx="91" cy="74" r="2.5" fill="#F26A38"></circle>
                  <circle cx="105" cy="74" r="2.5" fill="#F26A38"></circle>
                  <rect x="95" y="59" width="6" height="6" rx="1" fill="#34D399"></rect>

                  <!-- Downward Laser Scan Cone (Fires when stopping at each measurement point) -->
                  <g class="anim-cmm-laser">
                    <polygon points="98,76 70,164 126,164" fill="url(#cmm-laser-grad)"></polygon>
                    <line x1="98" y1="76" x2="98" y2="164" stroke="#F26A38" stroke-width="1.4" stroke-dasharray="4 3"></line>
                    <line x1="74" y1="162" x2="122" y2="162" stroke="#34D399" stroke-width="2.2"></line>
                    <circle cx="98" cy="162" r="3" fill="#34D399"></circle>
                  </g>
                </g>

                <!-- Tolerance Readout Tag -->
                <rect x="24" y="42" width="120" height="44" rx="2" fill="#171C1A" stroke="#2E3530"></rect>
                <text x="34" y="59" fill="#F26A38" font-family="JetBrains Mono, monospace" font-size="9">SCANNING PROFILE</text>
                <text x="34" y="75" fill="#F1F0EA" font-family="JetBrains Mono, monospace" font-size="11">DEV: +0.0018 mm</text>
              </svg>
            </div>

            <!-- 4 Inspection Step Boxes with Synchronized Green PASS Checkmarks -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 text-center">
              <div class="relative p-2.5 bg-graphite border border-steel-border-dark rounded-sm flex flex-col items-center gap-1">
                <div class="flex items-center justify-center gap-1.5">
                  <span class="font-mono text-label-sm text-dark-primary">01</span>
                  <span class="anim-cmm-pass-1 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/60 text-emerald-400 font-mono text-[10px] font-semibold leading-none">
                    <span class="material-symbols-outlined text-[12px]" aria-hidden="true">check_circle</span>
                    <span>PASS</span>
                  </span>
                </div>
                <span class="font-body text-body-sm text-warm-ivory">IQC Phôi</span>
              </div>

              <div class="relative p-2.5 bg-graphite border border-steel-border-dark rounded-sm flex flex-col items-center gap-1">
                <div class="flex items-center justify-center gap-1.5">
                  <span class="font-mono text-label-sm text-dark-primary">02</span>
                  <span class="anim-cmm-pass-2 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/60 text-emerald-400 font-mono text-[10px] font-semibold leading-none">
                    <span class="material-symbols-outlined text-[12px]" aria-hidden="true">check_circle</span>
                    <span>PASS</span>
                  </span>
                </div>
                <span class="font-body text-body-sm text-warm-ivory">IPQC Ca</span>
              </div>

              <div class="relative p-2.5 bg-graphite border border-steel-border-dark rounded-sm flex flex-col items-center gap-1">
                <div class="flex items-center justify-center gap-1.5">
                  <span class="font-mono text-label-sm text-dark-primary">03</span>
                  <span class="anim-cmm-pass-3 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/60 text-emerald-400 font-mono text-[10px] font-semibold leading-none">
                    <span class="material-symbols-outlined text-[12px]" aria-hidden="true">check_circle</span>
                    <span>PASS</span>
                  </span>
                </div>
                <span class="font-body text-body-sm text-warm-ivory">FQC CMM</span>
              </div>

              <div class="relative p-2.5 bg-graphite border border-steel-border-dark rounded-sm flex flex-col items-center gap-1">
                <div class="flex items-center justify-center gap-1.5">
                  <span class="font-mono text-label-sm text-dark-primary">04</span>
                  <span class="anim-cmm-pass-4 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/60 text-emerald-400 font-mono text-[10px] font-semibold leading-none">
                    <span class="material-symbols-outlined text-[12px]" aria-hidden="true">check_circle</span>
                    <span>PASS</span>
                  </span>
                </div>
                <span class="font-body text-body-sm text-warm-ivory">PPAP Lv.3</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right 1/2 Width (Light Warm Ivory): B2B QA/QC & Audit Readiness -->
        <div class="relative bg-warm-ivory text-graphite min-h-[512px] p-6 sm:p-10 lg:p-14 flex flex-col justify-center blueprint-grid-light">
          <div class="max-w-xl flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary font-semibold uppercase tracking-wider" data-design-text-token="label-sm">KIỂM SOÁT CHẤT LƯỢNG ZERO-DEFECT</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              Minh bạch dữ liệu đo kiểm. <span class="text-light-primary">Sẵn sàng Audit 100%.</span>
            </h2>
            <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Mỗi lô hàng xuất xưởng đều đi kèm hồ sơ kiểm tra kích thước CMM 3D, biểu đồ năng lực quy trình (Cpk) và mã QR truy xuất nguồn gốc đến từng ca máy.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="p-4 bg-white border border-steel-border rounded-sm shadow-sm">
                <span class="material-symbols-outlined text-title-md text-light-primary mb-2 block" aria-hidden="true">biotech</span>
                <h3 class="font-headline font-bold text-headline-sm text-graphite" data-design-text-token="headline-sm">Quang phổ &amp; Độ cứng</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-1" data-design-text-token="body-sm">Kiểm tra thành phần hợp kim OES, độ cứng Rockwell/Vickers và độ dày lớp mạ X-Ray.</p>
              </div>
              <div class="p-4 bg-white border border-steel-border rounded-sm shadow-sm">
                <span class="material-symbols-outlined text-title-md text-light-primary mb-2 block" aria-hidden="true">qr_code_2</span>
                <h3 class="font-headline font-bold text-headline-sm text-graphite" data-design-text-token="headline-sm">Truy xuất MES / QR</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-1" data-design-text-token="body-sm">Lưu trữ lịch sử phôi, dao cắt, người vận hành và kết quả đo FAI/PPAP trong 10 năm.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
</main>` as const;
