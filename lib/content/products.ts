export const productsMainHtml = `<main id="top" class="min-h-[1024px]">

    <!-- 1. HERO – HỒ SƠ NĂNG LỰC B2B & GIẢI PHÁP CÔNG NGHIỆP (DARK GRAPHITE) -->
    <section class="relative bg-graphite overflow-hidden border-b border-steel-border-dark min-h-[560px] lg:min-h-[610px] flex flex-col lg:flex-row lg:items-center">
      <!-- Layered Background Photo + Grid -->
      <div class="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img src="/assets/imgs/products_hero_showroom_background.webp" alt="Dây chuyền gia công CNC công nghiệp tại nhà máy Hưng Việt" class="w-full h-full object-cover object-center opacity-20">
        <div class="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/95 to-graphite/75"></div>
        <div class="absolute inset-0 industrial-grid opacity-75"></div>
      </div>

      <!-- Bottom-Left Kinetic Mechanical Gear Cluster -->
      <div class="pointer-events-none absolute bottom-0 left-0 z-[5] overflow-hidden" aria-hidden="true">
        <svg width="360" height="210" viewBox="0 0 360 210" fill="none" class="opacity-30">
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
          <g transform="translate(178, 114)">
            <g class="anim-gear-ccw">
              <circle cx="0" cy="0" r="38" stroke="#F26A38" stroke-width="9" stroke-dasharray="10 6"></circle>
              <circle cx="0" cy="0" r="31" stroke="#F1F0EA" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="12" stroke="#87918A" stroke-width="1.2"></circle>
              <line x1="-31" y1="0" x2="31" y2="0" stroke="#87918A" stroke-width="1.2"></line>
              <line x1="0" y1="-31" x2="0" y2="31" stroke="#87918A" stroke-width="1.2"></line>
              <circle cx="0" cy="0" r="5" fill="#F1F0EA"></circle>
            </g>
          </g>
          <g transform="translate(216, 184)">
            <g class="anim-gear-cw-fast">
              <circle cx="0" cy="0" r="30" stroke="#87918A" stroke-width="8" stroke-dasharray="8 5"></circle>
              <circle cx="0" cy="0" r="23" stroke="#87918A" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="9" stroke="#F26A38" stroke-width="1.2"></circle>
              <circle cx="0" cy="0" r="4" fill="#F26A38"></circle>
            </g>
          </g>
        </svg>
      </div>

      <!-- Right-Side Full-Height Slanted Precision CNC Showcase -->
      <div class="hidden lg:block absolute right-0 top-0 bottom-0 left-[49%] z-0 pointer-events-none clip-diagonal-factory-shadow" aria-hidden="true">
        <div class="relative w-full h-full clip-diagonal-factory overflow-hidden bg-graphite-elevated">
          <img src="/assets/imgs/products_hero_oem_facility.webp" alt="Trung tâm gia công CNC đa trục chính xác cao tại nhà máy Hưng Việt" class="w-full h-full object-cover object-center">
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
          <span class="font-mono text-label-sm text-dark-primary block leading-tight" data-design-text-token="label-sm">B2B CAPABILITY DOSSIER // 2026</span>
          <span class="font-mono text-label-sm text-warm-ivory/90 block leading-tight mt-0.5" data-design-text-token="label-sm">ISO 9001:2015 • OEM / ODM / TURNKEY</span>
        </div>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-16 w-full">
        <div class="max-w-xl flex flex-col gap-gutter-md">
          <div class="flex items-center gap-2.5">
            <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">HỒ SƠ NĂNG LỰC &amp; GIẢI PHÁP B2B</span>
          </div>

          <h1 class="font-display font-extrabold text-display-lg-mobile md:text-display-lg text-warm-ivory uppercase tracking-tight text-balance" data-design-text-token="display-lg">
            ĐỐI TÁC CHẾ TẠO OEM &amp; <span class="text-dark-primary">TỰ ĐỘNG HÓA NHÀ MÁY.</span>
          </h1>

          <p class="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-lg" data-design-text-token="body-md">
            Cung ứng chuỗi sản xuất B2B toàn diện cho doanh nghiệp FDI và tập đoàn công nghiệp: từ gia công chi tiết CNC hàng loạt, chế tạo máy chuyên dụng đến tích hợp trạm robot &amp; đồ gá đạt chuẩn kiểm soát PPAP/CMM.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <a href="#danh-muc-san-pham" data-gear-color="#A43700" class="btn-gear-solid inline-flex items-center gap-2 px-5 py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors duration-state-change">
              <span data-design-text-token="label-lg">HỒ SƠ NĂNG LỰC SẢN PHẨM</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_downward</span>
            </a>
            <a href="/contact" class="btn-gear-outline inline-flex items-center gap-2 px-5 py-3 bg-transparent border border-steel-border-dark text-warm-ivory font-label text-label-lg rounded-sm">
              <span data-design-text-token="label-lg">GỬI RFQ / ĐẶT LỊCH AUDIT</span>
            </a>
          </div>

          <!-- 4 B2B Capability Metrics -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-steel-border-dark">
            <div>
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">120+</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Đối tác FDI / OEM</div>
            </div>
            <div>
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">1 – 100K+</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">MOQ Mẫu &amp; Hàng loạt</div>
            </div>
            <div>
              <div class="font-display font-bold text-headline-sm text-dark-primary tabular-nums leading-tight" data-design-text-token="headline-sm">±0.005 mm</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Dung sai CNC 5 trục</div>
            </div>
            <div>
              <div class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums leading-tight" data-design-text-token="headline-sm">100%</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Báo cáo CMM &amp; NDA</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Hero Photo -->
      <div class="lg:hidden w-full h-56 sm:h-72 border-t border-steel-border-dark">
        <img src="/assets/imgs/products_hero_oem_facility.webp" alt="Trung tâm gia công CNC đa trục chính xác cao tại nhà máy Hưng Việt" class="w-full h-full object-cover object-center">
      </div>
    </section>

    <!-- 2. LĨNH VỰC HOẠT ĐỘNG CỐT LÕI – SCALABLE VERTICAL RAIL & B2B CAPABILITY DOSSIER (WARM IVORY) -->
    <section id="linh-vuc" class="relative bg-warm-ivory text-graphite py-section-mobile lg:py-20 border-b border-steel-border overflow-hidden">
      <!-- Dynamic Blueprint Grid + Kinetic Concentric CAD Micrometer Dial -->
      <div class="absolute inset-0 z-0 blueprint-grid-light pointer-events-none" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -top-24 -right-24 z-0 opacity-[0.13] hidden md:block" aria-hidden="true">
        <svg width="460" height="460" viewBox="0 0 460 460" fill="none">
          <g transform="translate(230, 230)">
            <g class="anim-gear-cw">
              <circle cx="0" cy="0" r="205" stroke="#171C1A" stroke-width="1.5" stroke-dasharray="10 8"></circle>
              <circle cx="0" cy="0" r="175" stroke="#A43700" stroke-width="1.5" stroke-dasharray="28 12"></circle>
              <line x1="-215" y1="0" x2="215" y2="0" stroke="#171C1A" stroke-width="1" stroke-dasharray="4 6"></line>
              <line x1="0" y1="-215" x2="0" y2="215" stroke="#171C1A" stroke-width="1" stroke-dasharray="4 6"></line>
            </g>
            <g class="anim-gear-ccw-slow">
              <circle cx="0" cy="0" r="132" stroke="#171C1A" stroke-width="12" stroke-dasharray="14 10"></circle>
              <circle cx="0" cy="0" r="118" stroke="#171C1A" stroke-width="1.5"></circle>
              <circle cx="0" cy="0" r="64" stroke="#A43700" stroke-width="2" stroke-dasharray="6 4"></circle>
            </g>
          </g>
        </svg>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-10">
          <div class="max-w-2xl">
            <div class="flex items-center gap-2.5 mb-3">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider" data-design-text-token="label-sm">NĂNG LỰC CỐT LÕI // B2B CAPABILITIES</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              04 Trụ cột sản xuất <span class="text-light-primary">chuẩn công nghiệp.</span>
            </h2>
          </div>
          <p class="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty" data-design-text-token="body-md">
            Cấu trúc phân khu dọc giúp dễ dàng mở rộng nhiều lĩnh vực trong tương lai, cung cấp đầy đủ thông số thiết bị, MOQ và chuẩn kiểm soát QA/QC cho đối tác thu mua.
          </p>
        </div>

        <!-- 12-Col Asymmetric B2B Explorer: Left Compact Switchboard (3 cols) + Conduit & Gear Bay (1 col) + Right Fixed-Height Chamber (8 cols) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-0 items-stretch">
          <!-- Left 3 Cols: Compact Tactile Mechanical Control Switches -->
          <div class="lg:col-span-3 flex flex-col gap-3" role="tablist" aria-label="Bảng điều khiển lĩnh vực Hưng Việt">
            <div class="flex items-center justify-between px-3 py-2 rounded-sm bg-graphite text-warm-ivory border border-steel-border-dark">
              <span class="font-mono text-label-sm text-dark-on-surface-variant tracking-wider" data-design-text-token="label-sm">CONTROL // MODULE</span>
              <span id="console-status" class="font-mono text-label-sm text-dark-primary inline-flex items-center gap-1.5" data-design-text-token="label-sm">
                <span class="w-2 h-2 rounded-full bg-industrial-orange inline-block"></span>
                <span>ENGAGED</span>
              </span>
            </div>

            <button type="button" role="tab" aria-selected="true" data-sector="cnc" class="sector-tab group relative w-full text-left p-3 rounded-sm bg-graphite text-warm-ivory border-2 border-industrial-orange border-b-[4px] shadow-lg flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="sector-icon-box w-9 h-9 rounded-sm bg-industrial-orange text-graphite flex items-center justify-center shrink-0 transition-colors">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">precision_manufacturing</span>
                </span>
                <div class="min-w-0">
                  <span class="sector-code font-mono text-label-sm text-dark-primary block leading-tight" data-design-text-token="label-sm">01 // CNC</span>
                  <span class="font-headline font-bold text-title-md block truncate">Gia công CNC Chính xác</span>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="sector-led w-2 h-2 rounded-full sector-led-active" aria-hidden="true"></span>
                <span class="sector-arrow material-symbols-outlined text-body-md text-dark-primary" aria-hidden="true">power_settings_new</span>
              </div>
            </button>

            <button type="button" role="tab" aria-selected="false" data-sector="machine" class="sector-tab group relative w-full text-left p-3 rounded-sm bg-light-surface-container text-graphite border border-steel-border border-b-[4px] hover:border-industrial-orange flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="sector-icon-box w-9 h-9 rounded-sm bg-warm-ivory border border-steel-border text-light-primary flex items-center justify-center shrink-0 transition-colors">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">settings_suggest</span>
                </span>
                <div class="min-w-0">
                  <span class="sector-code font-mono text-label-sm text-light-primary block leading-tight" data-design-text-token="label-sm">02 // MACHINERY</span>
                  <span class="font-headline font-bold text-title-md block truncate">Chế tạo Máy &amp; Dây chuyền</span>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="sector-led w-2 h-2 rounded-full bg-steel-border" aria-hidden="true"></span>
                <span class="sector-arrow material-symbols-outlined text-body-md text-steel-gray" aria-hidden="true">power_settings_new</span>
              </div>
            </button>

            <button type="button" role="tab" aria-selected="false" data-sector="robot" class="sector-tab group relative w-full text-left p-3 rounded-sm bg-light-surface-container text-graphite border border-steel-border border-b-[4px] hover:border-industrial-orange flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="sector-icon-box w-9 h-9 rounded-sm bg-warm-ivory border border-steel-border text-light-primary flex items-center justify-center shrink-0 transition-colors">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">smart_toy</span>
                </span>
                <div class="min-w-0">
                  <span class="sector-code font-mono text-label-sm text-light-primary block leading-tight" data-design-text-token="label-sm">03 // ROBOTICS</span>
                  <span class="font-headline font-bold text-title-md block truncate">Robot &amp; Tự động hóa</span>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="sector-led w-2 h-2 rounded-full bg-steel-border" aria-hidden="true"></span>
                <span class="sector-arrow material-symbols-outlined text-body-md text-steel-gray" aria-hidden="true">power_settings_new</span>
              </div>
            </button>

            <button type="button" role="tab" aria-selected="false" data-sector="jigs" class="sector-tab group relative w-full text-left p-3 rounded-sm bg-light-surface-container text-graphite border border-steel-border border-b-[4px] hover:border-industrial-orange flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="sector-icon-box w-9 h-9 rounded-sm bg-warm-ivory border border-steel-border text-light-primary flex items-center justify-center shrink-0 transition-colors">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">straighten</span>
                </span>
                <div class="min-w-0">
                  <span class="sector-code font-mono text-label-sm text-light-primary block leading-tight" data-design-text-token="label-sm">04 // TOOLING</span>
                  <span class="font-headline font-bold text-title-md block truncate">Đồ gá, Khuôn &amp; Dưỡng kiểm</span>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="sector-led w-2 h-2 rounded-full bg-steel-border" aria-hidden="true"></span>
                <span class="sector-arrow material-symbols-outlined text-body-md text-steel-gray" aria-hidden="true">power_settings_new</span>
              </div>
            </button>

            <!-- B2B Engineering Support Card at bottom of rail -->
            <div class="mt-auto p-3.5 rounded-sm bg-graphite-elevated text-warm-ivory border border-steel-border-dark flex items-start gap-2.5">
              <span class="material-symbols-outlined text-title-md text-dark-primary shrink-0 mt-0.5" aria-hidden="true">verified_user</span>
              <div>
                <span class="font-mono text-label-sm text-dark-primary block" data-design-text-token="label-sm">BẢO MẬT BẢN VẼ NDA</span>
                <span class="font-body text-body-sm text-dark-on-surface-variant block mt-0.5" data-design-text-token="body-sm">Cam kết bảo mật tuyệt đối file STEP/IGES &amp; BOM.</span>
              </div>
            </div>
          </div>

          <!-- Middle 1 Col (Desktop): Dynamic Aligned Gray Wires + 4-Button J-Box + 4 Compact Detailed Solid Gears + 3 Compact Detailed Pistons -->
          <div id="conduit-middle-bay" class="hidden lg:flex lg:col-span-1 relative z-0 items-stretch select-none pointer-events-none" aria-hidden="true">
            <!-- 1. Gray Conduit Wires SVG -->
            <svg id="conduit-wires-svg" viewBox="0 0 110 620" class="absolute inset-0 w-full h-full overflow-visible">
              <path id="conduit-wire-0" d="M 0 76 L 16 76 L 44 268 L 66 268" class="conduit-wire-gray"></path>
              <path id="conduit-wire-1" d="M 0 150 L 22 150 L 44 294 L 66 294" class="conduit-wire-gray"></path>
              <path id="conduit-wire-2" d="M 0 224 L 22 224 L 44 320 L 66 320" class="conduit-wire-gray"></path>
              <path id="conduit-wire-3" d="M 0 298 L 16 298 L 44 346 L 66 346" class="conduit-wire-gray"></path>
              <circle id="conduit-dot-0" cx="0" cy="76" r="3" fill="#7D8680"></circle>
              <circle id="conduit-dot-1" cx="0" cy="150" r="3" fill="#7D8680"></circle>
              <circle id="conduit-dot-2" cx="0" cy="224" r="3" fill="#7D8680"></circle>
              <circle id="conduit-dot-3" cx="0" cy="298" r="3" fill="#7D8680"></circle>
              <circle id="conduit-socket-0" cx="66" cy="268" r="3" fill="#202622" stroke="#7D8680" stroke-width="1.3"></circle>
              <circle id="conduit-socket-1" cx="66" cy="294" r="3" fill="#202622" stroke="#7D8680" stroke-width="1.3"></circle>
              <circle id="conduit-socket-2" cx="66" cy="320" r="3" fill="#202622" stroke="#7D8680" stroke-width="1.3"></circle>
              <circle id="conduit-socket-3" cx="66" cy="346" r="3" fill="#202622" stroke="#7D8680" stroke-width="1.3"></circle>
            </svg>

            <!-- 2. 4 Compact Detailed Solid No-Hole Gears -->
            <svg viewBox="0 0 108 180" class="absolute right-0 top-2 w-[108px] h-[180px] overflow-visible z-0">
              <g transform="translate(105, 28)">
                <g id="junc-gear-3" class="junction-gear">
                  <path d="M -2.5,-15 L 2.5,-15 L 3.4,-11.5 A 12,12 0 0 1 6.7,-10.1 L 9.8,-11.9 L 13.3,-8.4 L 11.5,-5.3 A 12,12 0 0 1 12.9,-2 L 16.4,-1.1 L 16.4,3.9 L 12.9,4.8 A 12,12 0 0 1 11.5,8.1 L 13.3,11.2 L 9.8,14.7 L 6.7,12.9 A 12,12 0 0 1 3.4,14.3 L 2.5,17.8 L -2.5,17.8 L -3.4,14.3 A 12,12 0 0 1 -6.7,12.9 L -9.8,14.7 L -13.3,11.2 L -11.5,8.1 A 12,12 0 0 1 -12.9,4.8 L -16.4,3.9 L -16.4,-1.1 L -12.9,-2 A 12,12 0 0 1 -11.5,-5.3 L -13.3,-8.4 L -9.8,-11.9 L -6.7,-10.1 A 12,12 0 0 1 -3.4,-11.5 Z" transform="translate(0,-1.4)" fill="#171C1A" stroke="#323934" stroke-width="0.9"></path>
                  <circle cx="0" cy="0" r="8.2" fill="none" stroke="#2B322D" stroke-width="0.8"></circle>
                  <circle cx="0" cy="-4.5" r="1.1" fill="#3B443E"></circle>
                  <circle cx="4.5" cy="0" r="1.1" fill="#3B443E"></circle>
                  <circle cx="0" cy="4.5" r="1.1" fill="#3B443E"></circle>
                  <circle cx="-4.5" cy="0" r="1.1" fill="#3B443E"></circle>
                </g>
              </g>
              <g transform="translate(91, 64)">
                <g id="junc-gear-1" class="junction-gear">
                  <path d="M -3.5,-27 L 3.5,-27 L 4.5,-22.2 A 22.5,22.5 0 0 1 10.6,-19.8 L 14.8,-22.6 L 19.8,-17.6 L 17,-13.4 A 22.5,22.5 0 0 1 19.8,-7.3 L 24.6,-6.3 L 24.6,0.7 L 19.8,1.7 A 22.5,22.5 0 0 1 17,7.8 L 19.8,12 L 14.8,17 L 10.6,14.2 A 22.5,22.5 0 0 1 4.5,16.6 L 3.5,21.4 L -3.5,21.4 L -4.5,16.6 A 22.5,22.5 0 0 1 -10.6,14.2 L -14.8,17 L -19.8,12 L -17,7.8 A 22.5,22.5 0 0 1 -19.8,1.7 L -24.6,0.7 L -24.6,-6.3 L -19.8,-7.3 A 22.5,22.5 0 0 1 -17,-13.4 L -19.8,-17.6 L -14.8,-22.6 L -10.6,-19.8 A 22.5,22.5 0 0 1 -4.5,-22.2 Z" transform="translate(0,2.8)" fill="#171C1A" stroke="#323934" stroke-width="1"></path>
                  <circle cx="0" cy="0" r="15.5" fill="none" stroke="#2B322D" stroke-width="1"></circle>
                  <circle cx="0" cy="0" r="9.5" fill="none" stroke="#3A423C" stroke-width="0.9" stroke-dasharray="2.5 2"></circle>
                  <circle cx="0" cy="-12.5" r="1.4" fill="#464F49"></circle>
                  <circle cx="10.8" cy="-6.2" r="1.4" fill="#464F49"></circle>
                  <circle cx="10.8" cy="6.2" r="1.4" fill="#464F49"></circle>
                  <circle cx="0" cy="12.5" r="1.4" fill="#464F49"></circle>
                  <circle cx="-10.8" cy="6.2" r="1.4" fill="#464F49"></circle>
                  <circle cx="-10.8" cy="-6.2" r="1.4" fill="#464F49"></circle>
                </g>
              </g>
              <g transform="translate(95, 110)">
                <g id="junc-gear-2" class="junction-gear">
                  <path d="M -2.8,-20.5 L 2.8,-20.5 L 3.7,-16.7 A 17,17 0 0 1 8.4,-14.8 L 11.7,-17 L 15.7,-13 L 13.5,-9.7 A 17,17 0 0 1 15.4,-5 L 19.2,-4.1 L 19.2,1.5 L 15.4,2.4 A 17,17 0 0 1 13.5,7.1 L 15.7,10.4 L 11.7,14.4 L 8.4,12.2 A 17,17 0 0 1 3.7,14.1 L 2.8,17.9 L -2.8,17.9 L -3.7,14.1 A 17,17 0 0 1 -8.4,12.2 L -11.7,14.4 L -15.7,10.4 L -13.5,7.1 A 17,17 0 0 1 -15.4,2.4 L -19.2,1.5 L -19.2,-4.1 L -15.4,-5 A 17,17 0 0 1 -13.5,-9.7 L -15.7,-13 L -11.7,-17 L -8.4,-14.8 A 17,17 0 0 1 -3.7,-16.7 Z" transform="translate(0,1.3)" fill="#171C1A" stroke="#323934" stroke-width="0.95"></path>
                  <circle cx="0" cy="0" r="11.5" fill="none" stroke="#2B322D" stroke-width="0.9"></circle>
                  <circle cx="0" cy="-7" r="1.2" fill="#464F49"></circle>
                  <circle cx="7" cy="0" r="1.2" fill="#464F49"></circle>
                  <circle cx="0" cy="7" r="1.2" fill="#464F49"></circle>
                  <circle cx="-7" cy="0" r="1.2" fill="#464F49"></circle>
                </g>
              </g>
              <g transform="translate(105, 144)">
                <g id="junc-gear-4" class="junction-gear">
                  <path d="M -2.2,-13.5 L 2.2,-13.5 L 3,-10.3 A 10.6,10.6 0 0 1 6,-9 L 8.8,-10.6 L 11.9,-7.5 L 10.3,-4.7 A 10.6,10.6 0 0 1 11.6,-1.7 L 14.8,-0.9 L 14.8,3.5 L 11.6,4.3 A 10.6,10.6 0 0 1 10.3,7.3 L 11.9,10.1 L 8.8,13.2 L 6,11.6 A 10.6,10.6 0 0 1 3,12.9 L 2.2,16.1 L -2.2,16.1 L -3,12.9 A 10.6,10.6 0 0 1 -6,11.6 L -8.8,13.2 L -11.9,10.1 L -10.3,7.3 A 10.6,10.6 0 0 1 -11.6,4.3 L -14.8,3.5 L -14.8,-0.9 L -11.6,-1.7 A 10.6,10.6 0 0 1 -10.3,-4.7 L -11.9,-7.5 L -8.8,-10.6 L -6,-9 A 10.6,10.6 0 0 1 -3,-10.3 Z" transform="translate(0,-1.3)" fill="#171C1A" stroke="#323934" stroke-width="0.9"></path>
                  <circle cx="0" cy="0" r="7" fill="none" stroke="#2B322D" stroke-width="0.8"></circle>
                  <circle cx="-3.5" cy="-3.5" r="1" fill="#3B443E"></circle>
                  <circle cx="3.5" cy="3.5" r="1" fill="#3B443E"></circle>
                </g>
              </g>
            </svg>

            <!-- 3. Compact Horizontal Micro-Pistons -->
            <svg viewBox="0 0 56 48" class="absolute right-0 bottom-6 w-14 h-12 overflow-visible z-10">
              <g transform="translate(0, 2)">
                <rect x="30" y="1" width="26" height="11" rx="0.5" fill="#171C1A" stroke="#323934" stroke-width="1"></rect>
                <line x1="36" y1="2" x2="36" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <line x1="42" y1="2" x2="42" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <line x1="48" y1="2" x2="48" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <rect x="27" y="2.5" width="3" height="8" rx="0.5" fill="#2B322D" stroke="#7D8680" stroke-width="0.7"></rect>
                <circle cx="25" cy="6.5" r="4.5" fill="#F26A38" opacity="0" class="piston-spark" id="piston-spark-1"></circle>
                <g id="piston-rod-1" class="piston-rod">
                  <rect x="12" y="4.5" width="16" height="4" fill="#949E97"></rect>
                  <rect x="12" y="5.3" width="16" height="1.2" fill="#D5DDD7"></rect>
                  <rect x="6" y="2.5" width="6" height="8" rx="0.8" fill="#202622" stroke="#F26A38" stroke-width="1"></rect>
                  <circle cx="9" cy="6.5" r="1.2" fill="#D5DDD7"></circle>
                </g>
              </g>
              <g transform="translate(0, 18)">
                <rect x="30" y="1" width="26" height="11" rx="0.5" fill="#171C1A" stroke="#323934" stroke-width="1"></rect>
                <line x1="36" y1="2" x2="36" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <line x1="42" y1="2" x2="42" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <line x1="48" y1="2" x2="48" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <rect x="27" y="2.5" width="3" height="8" rx="0.5" fill="#2B322D" stroke="#7D8680" stroke-width="0.7"></rect>
                <circle cx="25" cy="6.5" r="4.5" fill="#F26A38" opacity="0" class="piston-spark" id="piston-spark-2"></circle>
                <g id="piston-rod-2" class="piston-rod">
                  <rect x="12" y="4.5" width="16" height="4" fill="#949E97"></rect>
                  <rect x="12" y="5.3" width="16" height="1.2" fill="#D5DDD7"></rect>
                  <rect x="6" y="2.5" width="6" height="8" rx="0.8" fill="#202622" stroke="#F26A38" stroke-width="1"></rect>
                  <circle cx="9" cy="6.5" r="1.2" fill="#D5DDD7"></circle>
                </g>
              </g>
              <g transform="translate(0, 34)">
                <rect x="30" y="1" width="26" height="11" rx="0.5" fill="#171C1A" stroke="#323934" stroke-width="1"></rect>
                <line x1="36" y1="2" x2="36" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <line x1="42" y1="2" x2="42" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <line x1="48" y1="2" x2="48" y2="11" stroke="#2B322D" stroke-width="0.9"></line>
                <rect x="27" y="2.5" width="3" height="8" rx="0.5" fill="#2B322D" stroke="#7D8680" stroke-width="0.7"></rect>
                <circle cx="25" cy="6.5" r="4.5" fill="#F26A38" opacity="0" class="piston-spark" id="piston-spark-3"></circle>
                <g id="piston-rod-3" class="piston-rod">
                  <rect x="12" y="4.5" width="16" height="4" fill="#949E97"></rect>
                  <rect x="12" y="5.3" width="16" height="1.2" fill="#D5DDD7"></rect>
                  <rect x="6" y="2.5" width="6" height="8" rx="0.8" fill="#202622" stroke="#F26A38" stroke-width="1"></rect>
                  <circle cx="9" cy="6.5" r="1.2" fill="#D5DDD7"></circle>
                </g>
              </g>
            </svg>

            <!-- 4. Electrical Junction Box -->
            <div id="jbox-panel" class="absolute right-0 top-[236px] w-11 bg-graphite border border-steel-border-dark border-r-0 rounded-l-sm p-1 shadow-xl z-20 flex flex-col gap-1.5">
              <span class="font-mono text-[8px] text-dark-on-surface-variant text-center tracking-wider leading-none py-0.5 border-b border-steel-border-dark">J-BOX</span>
              <div class="grid grid-cols-1 gap-1.5">
                <div data-jbox-btn="cnc" class="jbox-btn is-lit h-6 rounded-sm border border-steel-border-dark bg-graphite-elevated flex items-center justify-center font-mono text-[10px] font-semibold">01</div>
                <div data-jbox-btn="machine" class="jbox-btn h-6 rounded-sm border border-steel-border-dark bg-graphite-elevated text-dark-on-surface-variant flex items-center justify-center font-mono text-[10px] font-semibold">02</div>
                <div data-jbox-btn="robot" class="jbox-btn h-6 rounded-sm border border-steel-border-dark bg-graphite-elevated text-dark-on-surface-variant flex items-center justify-center font-mono text-[10px] font-semibold">03</div>
                <div data-jbox-btn="jigs" class="jbox-btn h-6 rounded-sm border border-steel-border-dark bg-graphite-elevated text-dark-on-surface-variant flex items-center justify-center font-mono text-[10px] font-semibold">04</div>
              </div>
            </div>
          </div>

          <!-- Right 8 Cols: Fixed-Height Machine Chamber -->
          <div id="sector-chamber" class="lg:col-span-8 relative z-10 bg-graphite text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-2xl flex flex-col">
            <!-- Mechanical Interlocking Chamber Shutter Overlay -->
            <div id="chamber-shutter" class="chamber-shutter-wrap" aria-hidden="true">
              <div class="chamber-shutter-plate chamber-shutter-top"></div>
              <div class="chamber-shutter-plate chamber-shutter-bottom"></div>
              <div class="chamber-shutter-badge bg-graphite/95 border border-industrial-orange px-4 py-2 rounded-sm flex items-center gap-2.5 shadow-xl">
                <span class="w-2.5 h-2.5 rounded-full bg-industrial-orange animate-ping inline-block"></span>
                <span class="font-mono text-label-sm text-warm-ivory tracking-wider">BOOTING MODULE...</span>
              </div>
            </div>

            <div class="relative h-[240px] sm:h-[300px] bg-graphite-elevated overflow-hidden shrink-0">
              <img id="sector-img" src="/assets/imgs/pillar_01_cnc_mass_production.webp" alt="Gia công chi tiết CNC chính xác cao tại Hưng Việt" class="w-full h-full object-cover object-center">
              <div class="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/25 to-transparent pointer-events-none"></div>
              <div class="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                <span id="sector-badge" class="font-mono text-label-sm bg-graphite/95 text-dark-primary px-3 py-1.5 border-l-2 border-industrial-orange" data-design-text-token="label-sm">
                  SECTOR 01 // 5-AXIS CNC &amp; SWISS TURN
                </span>
                <span id="sector-tolerance" class="font-mono text-label-sm bg-graphite/95 text-warm-ivory px-3 py-1.5 border border-steel-border-dark tabular-nums" data-design-text-token="label-sm">
                  DUNG SAI: ±0.005 MM
                </span>
              </div>
            </div>

            <div class="p-6 lg:p-8 flex flex-col justify-between gap-5 flex-1">
              <div class="flex flex-col gap-3">
                <h3 id="sector-title" class="font-display font-bold text-headline-lg-mobile md:text-headline-lg text-warm-ivory md:min-h-[76px]" data-design-text-token="headline-lg">
                  Gia công chi tiết cơ khí chính xác đa trục (OEM / Mass Production)
                </h3>
                <p id="sector-desc" class="font-body text-body-md text-dark-on-surface-variant leading-relaxed md:min-h-[72px]" data-design-text-token="body-md">
                  Đáp ứng chuỗi cung ứng Tier-1/Tier-2 cho các nhà máy FDI: gia công hàng loạt trục truyền động, bánh răng, mặt bích, vỏ hộp số trên hệ thống phay CNC 5 trục, tiện đùn Thụy Sĩ và cắt dây EDM.
                </p>
              </div>

              <!-- 4-Cell Fixed-Height B2B Procurement Matrix -->
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-steel-border-dark">
                <div class="bg-graphite-elevated p-3 rounded-sm border border-steel-border-dark min-h-[84px]">
                  <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">THIẾT BỊ CHỦ LỰC</span>
                  <span id="sector-equip" class="font-body text-body-sm text-warm-ivory block" data-design-text-token="body-sm">DMG Mori, Mazak 5-Axis, Citizen</span>
                </div>
                <div class="bg-graphite-elevated p-3 rounded-sm border border-steel-border-dark min-h-[84px]">
                  <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">QUY MÔ ĐƠN (MOQ)</span>
                  <span id="sector-moq" class="font-body text-body-sm text-warm-ivory block tabular-nums" data-design-text-token="body-sm">Mẫu 1 pcs → 100K+/tháng</span>
                </div>
                <div class="bg-graphite-elevated p-3 rounded-sm border border-steel-border-dark min-h-[84px]">
                  <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">KIỂM SOÁT QA / QC</span>
                  <span id="sector-qa" class="font-body text-body-sm text-warm-ivory block" data-design-text-token="body-sm">CMM 3D • FAI / PPAP Lv.3</span>
                </div>
                <div class="bg-graphite-elevated p-3 rounded-sm border border-steel-border-dark min-h-[84px]">
                  <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">NGÀNH ỨNG DỤNG</span>
                  <span id="sector-industry" class="font-body text-body-sm text-warm-ivory block" data-design-text-token="body-sm">Ô tô, Điện tử FDI, Bán dẫn</span>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span id="sector-leadtime" class="font-mono text-label-sm text-dark-on-surface-variant inline-flex items-center gap-2" data-design-text-token="label-sm">
                  <span class="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">schedule</span>
                  <span>LEAD TIME: Mẫu 5–7 ngày • Hàng loạt 2–3 tuần (JIT)</span>
                </span>
                <a href="/contact" id="sector-cta" data-gear-color="#A43700" class="btn-gear-solid inline-flex items-center gap-2 px-5 py-2.5 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors">
                  <span data-design-text-token="label-lg">Gửi hồ sơ mời thầu (RFQ)</span>
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">upload_file</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. HỒ SƠ NĂNG LỰC SẢN PHẨM & CỤM HỆ THỐNG B2B (DARK GRAPHITE) -->
    <section id="danh-muc-san-pham" class="relative bg-graphite text-warm-ivory py-section-mobile lg:py-20 border-b border-steel-border-dark overflow-hidden">
      <!-- Kinetic Industrial Grid + Metrology Scanline + Rotating Precision Chuck Watermark -->
      <div class="absolute inset-0 z-0 industrial-grid opacity-65 pointer-events-none" aria-hidden="true"></div>
      <div class="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-industrial-orange/[0.06] to-transparent border-b border-industrial-orange/25 pointer-events-none anim-scan-y-band z-0" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -bottom-24 -right-24 z-0 opacity-20 hidden lg:block" aria-hidden="true">
        <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
          <g transform="translate(210, 210)">
            <g class="anim-gear-ccw-slow">
              <circle cx="0" cy="0" r="185" stroke="#87918A" stroke-width="14" stroke-dasharray="16 10"></circle>
              <circle cx="0" cy="0" r="160" stroke="#F26A38" stroke-width="1.5" stroke-dasharray="8 6"></circle>
              <circle cx="0" cy="0" r="105" stroke="#87918A" stroke-width="1.5"></circle>
              <line x1="-185" y1="0" x2="185" y2="0" stroke="#87918A" stroke-width="1" stroke-dasharray="6 6"></line>
              <line x1="0" y1="-185" x2="0" y2="185" stroke="#87918A" stroke-width="1" stroke-dasharray="6 6"></line>
            </g>
          </g>
        </svg>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-6">
          <div>
            <div class="flex items-center gap-2.5 mb-3">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">HỒ SƠ NĂNG LỰC CHẾ TẠO // B2B PORTFOLIO</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-warm-ivory text-balance" data-design-text-token="display-md">
              Danh mục năng lực &amp; <span class="text-dark-primary">Cụm giải pháp B2B.</span>
            </h2>
          </div>
          <p class="font-body text-body-md text-dark-on-surface-variant max-w-md text-pretty" data-design-text-token="body-md">
            Mỗi hạng mục thể hiện năng lực đáp ứng hợp đồng OEM/ODM, sản lượng ổn định và tiêu chuẩn kiểm soát chất lượng cho nhà máy đối tác.
          </p>
        </div>

        <!-- Dedicated Full-Width Non-Wrapping Horizontal Scrollable Icon Tab Bar -->
        <div class="mb-8 border-b border-steel-border-dark pb-4">
          <div class="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Lọc danh mục năng lực B2B">
            <button type="button" data-filter="all" class="prod-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-industrial-orange text-graphite font-label text-label-lg transition-all duration-state-change shadow-md">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">apps</span>
              <span>Tất cả hạng mục</span>
              <span class="font-mono text-label-sm px-1.5 py-0.5 rounded-sm bg-graphite text-warm-ivory tabular-nums">06</span>
            </button>
            <button type="button" data-filter="cnc" class="prod-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-graphite-elevated border border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory font-label text-label-lg transition-all duration-state-change">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">precision_manufacturing</span>
              <span>Gia công OEM / CNC</span>
              <span class="font-mono text-label-sm px-1.5 py-0.5 rounded-sm bg-graphite tabular-nums">02</span>
            </button>
            <button type="button" data-filter="machine" class="prod-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-graphite-elevated border border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory font-label text-label-lg transition-all duration-state-change">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">settings_suggest</span>
              <span>Máy &amp; Dây chuyền Turnkey</span>
              <span class="font-mono text-label-sm px-1.5 py-0.5 rounded-sm bg-graphite tabular-nums">02</span>
            </button>
            <button type="button" data-filter="robot" class="prod-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-graphite-elevated border border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory font-label text-label-lg transition-all duration-state-change">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">smart_toy</span>
              <span>Tích hợp Robot Cell</span>
              <span class="font-mono text-label-sm px-1.5 py-0.5 rounded-sm bg-graphite tabular-nums">01</span>
            </button>
            <button type="button" data-filter="jigs" class="prod-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-graphite-elevated border border-steel-border-dark text-dark-on-surface-variant hover:border-industrial-orange hover:text-warm-ivory font-label text-label-lg transition-all duration-state-change">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">straighten</span>
              <span>Đồ gá &amp; Dưỡng kiểm QA</span>
              <span class="font-mono text-label-sm px-1.5 py-0.5 rounded-sm bg-graphite tabular-nums">01</span>
            </button>
          </div>
        </div>

        <!-- 6 B2B Capability Cards Grid -->
        <div id="product-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <!-- Card 1 -->
          <article data-category="cnc" class="prod-card bg-graphite-elevated border border-steel-border-dark rounded-sm overflow-hidden flex flex-col justify-between shadow-xl hover:border-industrial-orange transition-colors duration-state-change">
            <div>
              <div class="relative aspect-video bg-graphite overflow-hidden">
                <img src="/assets/imgs/portfolio_01_shafts_helical_gears.webp" alt="Trục truyền động và bánh răng xoắn CNC chính xác" class="w-full h-full object-cover object-center">
                <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span class="font-mono text-label-sm bg-graphite/95 text-dark-primary px-2.5 py-1 border-l-2 border-industrial-orange" data-design-text-token="label-sm">HV-CNC-01</span>
                  <span class="font-mono text-label-sm bg-graphite/90 text-warm-ivory px-2 py-1 border border-steel-border-dark" data-design-text-token="label-sm">OEM / MASS PROD</span>
                </div>
              </div>
              <div class="p-5 flex flex-col gap-3">
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Trục truyền động &amp; Bánh răng xoắn</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant leading-relaxed" data-design-text-token="body-sm">
                  Gia công phay lăn răng và mài tròn ngoài độ đồng tâm cao, thấm tôi chân không đạt 58–62 HRC cho chuỗi cung ứng hộp số công nghiệp.
                </p>
                <div class="grid grid-cols-2 gap-2 pt-2 border-t border-steel-border-dark text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">VẬT LIỆU / CHUẨN</span>
                    <span class="font-mono text-label-sm text-warm-ivory">SCM440 • ISO 2768-f</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">NĂNG LỰC CUNG ỨNG</span>
                    <span class="font-mono text-label-sm text-dark-primary tabular-nums">10.000+ pcs/tháng</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-steel-border-dark flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">±0.005 mm • CMM 100%</span>
              <button type="button" data-quote="Hồ sơ năng lực OEM: Trục truyền động &amp; Bánh răng xoắn (HV-CNC-01)" class="quote-trigger shrink-0 whitespace-nowrap font-label text-label-lg text-dark-primary hover:text-warm-ivory inline-flex items-center gap-1 transition-colors">
                <span>Yêu cầu RFQ</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </article>

          <!-- Card 2 -->
          <article data-category="cnc" class="prod-card bg-graphite-elevated border border-steel-border-dark rounded-sm overflow-hidden flex flex-col justify-between shadow-xl hover:border-industrial-orange transition-colors duration-state-change">
            <div>
              <div class="relative aspect-video bg-graphite overflow-hidden">
                <img src="/assets/imgs/portfolio_02_gearbox_hydraulic_housing.webp" alt="Cụm vỏ hộp số nhôm đúc phay 5 trục" class="w-full h-full object-cover object-center">
                <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span class="font-mono text-label-sm bg-graphite/95 text-dark-primary px-2.5 py-1 border-l-2 border-industrial-orange" data-design-text-token="label-sm">HV-CNC-02</span>
                  <span class="font-mono text-label-sm bg-graphite/90 text-warm-ivory px-2 py-1 border border-steel-border-dark" data-design-text-token="label-sm">5-AXIS TIER-1</span>
                </div>
              </div>
              <div class="p-5 flex flex-col gap-3">
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Vỏ hộp số &amp; Thân van thủy lực</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant leading-relaxed" data-design-text-token="body-sm">
                  Phay CNC 5 trục đồng thời mặt bích đa hướng, kiểm tra độ kín áp suất và vị trí lỗ lắp vòng bi theo hồ sơ PPAP cho đối tác FDI.
                </p>
                <div class="grid grid-cols-2 gap-2 pt-2 border-t border-steel-border-dark text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">VẬT LIỆU / CHUẨN</span>
                    <span class="font-mono text-label-sm text-warm-ivory">AL6061-T6 • ADC12</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">NĂNG LỰC CUNG ỨNG</span>
                    <span class="font-mono text-label-sm text-dark-primary tabular-nums">5.000+ cụm/tháng</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-steel-border-dark flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">±0.008 mm • PPAP Lv.3</span>
              <button type="button" data-quote="Hồ sơ năng lực 5-Axis: Vỏ hộp số &amp; Thân van thủy lực (HV-CNC-02)" class="quote-trigger shrink-0 whitespace-nowrap font-label text-label-lg text-dark-primary hover:text-warm-ivory inline-flex items-center gap-1 transition-colors">
                <span>Yêu cầu RFQ</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </article>

          <!-- Card 3 -->
          <article data-category="machine" class="prod-card bg-graphite-elevated border border-steel-border-dark rounded-sm overflow-hidden flex flex-col justify-between shadow-xl hover:border-industrial-orange transition-colors duration-state-change">
            <div>
              <div class="relative aspect-video bg-graphite overflow-hidden">
                <img src="/assets/imgs/portfolio_03_auto_assembly_inspection.webp" alt="Máy lắp ráp và kiểm tra bán tự động theo yêu cầu" class="w-full h-full object-cover object-center">
                <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span class="font-mono text-label-sm bg-graphite/95 text-dark-primary px-2.5 py-1 border-l-2 border-industrial-orange" data-design-text-token="label-sm">HV-MCH-03</span>
                  <span class="font-mono text-label-sm bg-graphite/90 text-warm-ivory px-2 py-1 border border-steel-border-dark" data-design-text-token="label-sm">TURNKEY PROJECT</span>
                </div>
              </div>
              <div class="p-5 flex flex-col gap-3">
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Máy lắp ráp &amp; Kiểm tra tự động</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant leading-relaxed" data-design-text-token="body-sm">
                  Hợp đồng trọn gói EPC cơ khí – điện – PLC tích hợp Vision Camera kiểm tra ngoại quan, tối ưu OEE dây chuyền nhà máy 24/7.
                </p>
                <div class="grid grid-cols-2 gap-2 pt-2 border-t border-steel-border-dark text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">NỀN TẢNG ĐIỀU KHIỂN</span>
                    <span class="font-mono text-label-sm text-warm-ivory">PLC Siemens • Keyence</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">CHU KỲ / BẢO HÀNH</span>
                    <span class="font-mono text-label-sm text-dark-primary tabular-nums">30 PPM • 24 tháng</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-steel-border-dark flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">FAT / SAT • CE Standard</span>
              <button type="button" data-quote="Hồ sơ Turnkey: Máy lắp ráp &amp; Kiểm tra tự động (HV-MCH-03)" class="quote-trigger shrink-0 whitespace-nowrap font-label text-label-lg text-dark-primary hover:text-warm-ivory inline-flex items-center gap-1 transition-colors">
                <span>Yêu cầu RFQ</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </article>

          <!-- Card 4 -->
          <article data-category="robot" class="prod-card bg-graphite-elevated border border-steel-border-dark rounded-sm overflow-hidden flex flex-col justify-between shadow-xl hover:border-industrial-orange transition-colors duration-state-change">
            <div>
              <div class="relative aspect-video bg-graphite overflow-hidden">
                <img src="/assets/imgs/portfolio_04_robot_welding_tending_cell.webp" alt="Trạm robot hàn MIG/TIG và cấp phôi tự động" class="w-full h-full object-cover object-center">
                <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span class="font-mono text-label-sm bg-graphite/95 text-dark-primary px-2.5 py-1 border-l-2 border-industrial-orange" data-design-text-token="label-sm">HV-RBT-04</span>
                  <span class="font-mono text-label-sm bg-graphite/90 text-warm-ivory px-2 py-1 border border-steel-border-dark" data-design-text-token="label-sm">ROBOTICS CELL</span>
                </div>
              </div>
              <div class="p-5 flex flex-col gap-3">
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Trạm Robot hàn &amp; Cấp phôi CNC</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant leading-relaxed" data-design-text-token="body-sm">
                  Tích hợp cánh tay robot 6 trục kèm bàn xoay gá hàn 2 trạm, rào chắn an toàn quang học và hệ thống hút khói chuẩn nhà máy FDI.
                </p>
                <div class="grid grid-cols-2 gap-2 pt-2 border-t border-steel-border-dark text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">HỆ ROBOT TÍCH HỢP</span>
                    <span class="font-mono text-label-sm text-warm-ivory">Fanuc / Yaskawa / ABB</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">ĐỘ LẶP LẠI / AN TOÀN</span>
                    <span class="font-mono text-label-sm text-dark-primary tabular-nums">±0.02 mm • ISO 10218</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-steel-border-dark flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">ROI 12–18 Tháng</span>
              <button type="button" data-quote="Giải pháp Robot Cell: Trạm Robot hàn &amp; Cấp phôi CNC (HV-RBT-04)" class="quote-trigger shrink-0 whitespace-nowrap font-label text-label-lg text-dark-primary hover:text-warm-ivory inline-flex items-center gap-1 transition-colors">
                <span>Yêu cầu RFQ</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </article>

          <!-- Card 5 -->
          <article data-category="jigs" class="prod-card bg-graphite-elevated border border-steel-border-dark rounded-sm overflow-hidden flex flex-col justify-between shadow-xl hover:border-industrial-orange transition-colors duration-state-change">
            <div>
              <div class="relative aspect-video bg-graphite overflow-hidden">
                <img src="/assets/imgs/portfolio_05_machining_jigs_go_no_go.webp" alt="Đồ gá hàn kẹp khí nén và dưỡng kiểm tra CMM" class="w-full h-full object-cover object-center">
                <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span class="font-mono text-label-sm bg-graphite/95 text-dark-primary px-2.5 py-1 border-l-2 border-industrial-orange" data-design-text-token="label-sm">HV-JIG-05</span>
                  <span class="font-mono text-label-sm bg-graphite/90 text-warm-ivory px-2 py-1 border border-steel-border-dark" data-design-text-token="label-sm">TOOLING &amp; QA</span>
                </div>
              </div>
              <div class="p-5 flex flex-col gap-3">
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Đồ gá gia công &amp; Dưỡng kiểm Go/No-Go</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant leading-relaxed" data-design-text-token="body-sm">
                  Thiết kế &amp; chế tạo đồ gá kẹp khí nén, đồ gá hàn khung xe và dưỡng kiểm biên dạng kèm chứng nhận hiệu chuẩn CMM cho dây chuyền FDI.
                </p>
                <div class="grid grid-cols-2 gap-2 pt-2 border-t border-steel-border-dark text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">VẬT LIỆU / ĐỘ CỨNG</span>
                    <span class="font-mono text-label-sm text-warm-ivory">SKD11 • 60–62 HRC</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">HIỆU CHUẨN</span>
                    <span class="font-mono text-label-sm text-dark-primary tabular-nums">CMM Mitutoyo 3D</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-steel-border-dark flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">±0.005 mm • 7–14 ngày</span>
              <button type="button" data-quote="Hồ sơ Tooling: Đồ gá gia công &amp; Dưỡng kiểm Go/No-Go (HV-JIG-05)" class="quote-trigger shrink-0 whitespace-nowrap font-label text-label-lg text-dark-primary hover:text-warm-ivory inline-flex items-center gap-1 transition-colors">
                <span>Yêu cầu RFQ</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </article>

          <!-- Card 6 -->
          <article data-category="machine" class="prod-card bg-graphite-elevated border border-steel-border-dark rounded-sm overflow-hidden flex flex-col justify-between shadow-xl hover:border-industrial-orange transition-colors duration-state-change">
            <div>
              <div class="relative aspect-video bg-graphite overflow-hidden">
                <img src="/assets/imgs/portfolio_06_smart_conveyor_sorting.webp" alt="Hệ thống băng tải con lăn và phân loại sản phẩm công nghiệp" class="w-full h-full object-cover object-center">
                <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span class="font-mono text-label-sm bg-graphite/95 text-dark-primary px-2.5 py-1 border-l-2 border-industrial-orange" data-design-text-token="label-sm">HV-SYS-06</span>
                  <span class="font-mono text-label-sm bg-graphite/90 text-warm-ivory px-2 py-1 border border-steel-border-dark" data-design-text-token="label-sm">INTRALOGISTICS</span>
                </div>
              </div>
              <div class="p-5 flex flex-col gap-3">
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Hệ thống Băng tải &amp; Phân loại thông minh</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant leading-relaxed" data-design-text-token="body-sm">
                  Kết cấu khung nhôm định hình hoặc inox vi sinh, tích hợp cân kiểm tra, đọc mã vạch MES/ERP và tay gạt phân loại tốc độ cao.
                </p>
                <div class="grid grid-cols-2 gap-2 pt-2 border-t border-steel-border-dark text-body-sm">
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">KẾT CẤU / CHUẨN</span>
                    <span class="font-mono text-label-sm text-warm-ivory">SUS304 • Modular</span>
                  </div>
                  <div>
                    <span class="font-mono text-label-sm text-dark-on-surface-variant block">TÍCH HỢP NHÀ MÁY</span>
                    <span class="font-mono text-label-sm text-dark-primary">SCADA / MES Ready</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-steel-border-dark flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">Layout theo KCN</span>
              <button type="button" data-quote="Hệ thống Băng tải &amp; Phân loại thông minh (HV-SYS-06)" class="quote-trigger shrink-0 whitespace-nowrap font-label text-label-lg text-dark-primary hover:text-warm-ivory inline-flex items-center gap-1 transition-colors">
                <span>Yêu cầu RFQ</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </article>
        </div>

        <!-- 4-Pillar B2B Supply Chain & QA Assurance Strip -->
        <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-steel-border-dark">
          <div class="flex items-start gap-3 p-4 rounded-sm bg-graphite-elevated/80 border border-steel-border-dark">
            <span class="material-symbols-outlined text-headline-sm text-dark-primary shrink-0" aria-hidden="true">lock</span>
            <div>
              <span class="font-headline font-bold text-title-md text-warm-ivory block">Bảo mật bản vẽ NDA 100%</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant block mt-0.5">Ký thỏa thuận bảo mật sở hữu trí tuệ trước khi nhận dữ liệu CAD.</span>
            </div>
          </div>
          <div class="flex items-start gap-3 p-4 rounded-sm bg-graphite-elevated/80 border border-steel-border-dark">
            <span class="material-symbols-outlined text-headline-sm text-dark-primary shrink-0" aria-hidden="true">fact_check</span>
            <div>
              <span class="font-headline font-bold text-title-md text-warm-ivory block">Báo cáo đo CMM &amp; PPAP</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant block mt-0.5">Xuất hồ sơ kiểm tra kích thước FAI/PPAP theo lô hàng xuất xưởng.</span>
            </div>
          </div>
          <div class="flex items-start gap-3 p-4 rounded-sm bg-graphite-elevated/80 border border-steel-border-dark">
            <span class="material-symbols-outlined text-headline-sm text-dark-primary shrink-0" aria-hidden="true">workspace_premium</span>
            <div>
              <span class="font-headline font-bold text-title-md text-warm-ivory block">Chứng chỉ CO/CQ &amp; RoHS</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant block mt-0.5">Truy xuất nguồn gốc phôi thép, hợp kim nhôm và xử lý bề mặt.</span>
            </div>
          </div>
          <div class="flex items-start gap-3 p-4 rounded-sm bg-graphite-elevated/80 border border-steel-border-dark">
            <span class="material-symbols-outlined text-headline-sm text-dark-primary shrink-0" aria-hidden="true">local_shipping</span>
            <div>
              <span class="font-headline font-bold text-title-md text-warm-ivory block">Giao hàng JIT tới KCN</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant block mt-0.5">Vận hành giao nhận định kỳ tại Bắc Ninh, Hải Phòng, Hà Nội, TP.HCM.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. VẬT LIỆU & XỬ LÝ BỀ MẶT – 50/50 SPLIT WITH FULL-HEIGHT BLACK MARQUEE SECTION -->
    <section id="vat-lieu" class="relative bg-warm-ivory text-graphite border-b border-steel-border overflow-hidden">
      <!-- Dynamic Blueprint Grid + Rotating Metallurgical Dial (Left Half) -->
      <div class="absolute inset-0 z-0 blueprint-grid-light pointer-events-none" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -bottom-28 -left-24 z-0 opacity-[0.12] hidden md:block" aria-hidden="true">
        <svg width="380" height="380" viewBox="0 0 380 380" fill="none">
          <g transform="translate(190, 190)">
            <g class="anim-gear-cw">
              <circle cx="0" cy="0" r="165" stroke="#171C1A" stroke-width="1.5" stroke-dasharray="12 8"></circle>
              <circle cx="0" cy="0" r="130" stroke="#A43700" stroke-width="2" stroke-dasharray="22 10"></circle>
              <circle cx="0" cy="0" r="78" stroke="#171C1A" stroke-width="1.5"></circle>
              <line x1="-175" y1="0" x2="175" y2="0" stroke="#171C1A" stroke-width="1" stroke-dasharray="4 6"></line>
              <line x1="0" y1="-175" x2="0" y2="175" stroke="#171C1A" stroke-width="1" stroke-dasharray="4 6"></line>
            </g>
          </g>
        </svg>
      </div>

      <div class="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-stretch">
        <!-- Left 1/2: Material Standards & Full 8-Material Certification Table -->
        <div class="px-5 md:px-page-margin lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))] lg:pr-12 py-12 lg:py-20 flex flex-col justify-center gap-gutter-md">
          <div class="flex items-center gap-2.5">
            <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider" data-design-text-token="label-sm">VẬT LIỆU &amp; XỬ LÝ BỀ MẶT</span>
          </div>
          <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
            Đa dạng hợp kim. <span class="text-light-primary">Đạt chuẩn CO/CQ.</span>
          </h2>
          <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
            Mọi lô phôi đầu vào tại Hưng Việt đều được kiểm tra thành phần hóa học, độ cứng và cấp chứng chỉ CO/CQ đầy đủ trước khi đưa vào gia công và xử lý bề mặt.
          </p>

          <!-- Expanded B2B Material Spec & Certification Table -->
          <div class="border-t border-steel-border pt-3 flex flex-col">
            <div class="flex items-center justify-between py-2 border-b border-steel-border/80 gap-3">
              <span class="font-body text-body-sm text-graphite font-medium" data-design-text-token="body-sm">AL6061-T6 / AL7075 (Anodize 25–50 µm)</span>
              <span class="font-mono text-label-sm text-light-primary shrink-0" data-design-text-token="label-sm">CO/CQ • ASTM B209</span>
            </div>
            <div class="flex items-center justify-between py-2 border-b border-steel-border/80 gap-3">
              <span class="font-body text-body-sm text-graphite font-medium" data-design-text-token="body-sm">SUS304 / SUS316L (Đánh bóng vi sinh)</span>
              <span class="font-mono text-label-sm text-light-primary shrink-0" data-design-text-token="label-sm">JIS G4303 • ROHS</span>
            </div>
            <div class="flex items-center justify-between py-2 border-b border-steel-border/80 gap-3">
              <span class="font-body text-body-sm text-graphite font-medium" data-design-text-token="body-sm">SCM440 / SKD11 (Thấm nitơ 58–64 HRC)</span>
              <span class="font-mono text-label-sm text-light-primary shrink-0" data-design-text-token="label-sm">JIS G4053 • CO/CQ</span>
            </div>
            <div class="flex items-center justify-between py-2 border-b border-steel-border/80 gap-3">
              <span class="font-body text-body-sm text-graphite font-medium" data-design-text-token="body-sm">Titan Ti-6Al-4V Grade 5 (950 MPa)</span>
              <span class="font-mono text-label-sm text-light-primary shrink-0" data-design-text-token="label-sm">ASTM F136 • REACH</span>
            </div>
            <div class="flex items-center justify-between py-2 border-b border-steel-border/80 gap-3">
              <span class="font-body text-body-sm text-graphite font-medium" data-design-text-token="body-sm">PEEK / POM-C / ESD (10⁶–10⁹ Ω)</span>
              <span class="font-mono text-label-sm text-light-primary shrink-0" data-design-text-token="label-sm">UL94 V-0 • ROHS</span>
            </div>
            <div class="flex items-center justify-between py-2 border-b border-steel-border/80 gap-3">
              <span class="font-body text-body-sm text-graphite font-medium" data-design-text-token="body-sm">Đồng C3604 / C1100 (Mạ Niken / Thiếc)</span>
              <span class="font-mono text-label-sm text-light-primary shrink-0" data-design-text-token="label-sm">JIS H3250 • REACH</span>
            </div>
            <div class="flex items-center justify-between py-2 border-b border-steel-border/80 gap-3">
              <span class="font-body text-body-sm text-graphite font-medium" data-design-text-token="body-sm">SUS440C / 17-4PH (Tôi chân không 60 HRC)</span>
              <span class="font-mono text-label-sm text-light-primary shrink-0" data-design-text-token="label-sm">AMS 5643 • CMM</span>
            </div>
            <div class="flex items-center justify-between py-2 gap-3">
              <span class="font-body text-body-sm text-graphite font-medium" data-design-text-token="body-sm">Gang cầu FCD450 / Nhôm đúc ADC12</span>
              <span class="font-mono text-label-sm text-light-primary shrink-0" data-design-text-token="label-sm">JIS G5502 • PPAP</span>
            </div>
          </div>
        </div>

        <!-- Right 1/2: Full-Height Black Section Wrapping 2-Column Marquee with Top/Bottom Edge Fade -->
        <div class="relative bg-graphite text-warm-ivory border-t lg:border-t-0 lg:border-l border-steel-border-dark overflow-hidden min-h-[480px] lg:min-h-0">
          <!-- Top & Bottom Soft Black Edge Fades -->
          <div class="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-graphite via-graphite/85 to-transparent z-20" aria-hidden="true"></div>
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-graphite via-graphite/85 to-transparent z-20" aria-hidden="true"></div>

          <div class="h-[480px] lg:h-auto lg:absolute lg:inset-0 px-5 sm:px-8 overflow-hidden">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
              <!-- Column 1 (Left): Scrolls Down Continuously -->
              <div class="mat-marquee-col h-full overflow-hidden">
                <div class="mat-marquee-track mat-scroll-down">
                  <!-- Group A -->
                  <div class="flex flex-col gap-4 pb-4">
                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_01_aluminum_al6061_al7075.webp" alt="Nhôm hợp kim AL6061-T6 và AL7075 Anodize đen" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">AL6061-T6 / AL7075</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Nhôm hàng không Anodize</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Trọng lượng nhẹ, chống oxy hóa bề mặt, phù hợp vỏ máy và đồ gá điện tử.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_03_alloy_steel_scm440_skd11.webp" alt="Thép hợp kim SCM440 và SKD11 mạ Niken" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">SCM440 / SKD11 / S45C</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Thép hợp kim chịu tải cao</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Độ bền kéo và chống mài mòn vượt trội cho trục, bánh răng và khuôn dập.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_04_titanium_ti_6al_4v.webp" alt="Hợp kim Titan Ti-6Al-4V gia công CNC 5 trục" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">TI-6AL-4V / GRADE 5</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Hợp kim Titan siêu bền</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Tỷ số bền/trọng lượng cao, chịu nhiệt và kháng hóa chất cho bán dẫn, y tế.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_05_engineering_plastics_peek_esd.webp" alt="Nhựa kỹ thuật PEEK POM-C và vật liệu chống tĩnh điện ESD" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">PEEK / POM-C / ESD</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Nhựa kỹ thuật &amp; ESD</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Ổn định kích thước, cách điện và chống tĩnh điện cho đồ gá test PCB.</p>
                      </div>
                    </article>
                  </div>
                  <!-- Group B (Seamless Loop Clone) -->
                  <div class="flex flex-col gap-4 pb-4" aria-hidden="true">
                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_01_aluminum_al6061_al7075.webp" alt="" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">AL6061-T6 / AL7075</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Nhôm hàng không Anodize</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Trọng lượng nhẹ, chống oxy hóa bề mặt, phù hợp vỏ máy và đồ gá điện tử.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_03_alloy_steel_scm440_skd11.webp" alt="" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">SCM440 / SKD11 / S45C</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Thép hợp kim chịu tải cao</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Độ bền kéo và chống mài mòn vượt trội cho trục, bánh răng và khuôn dập.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_04_titanium_ti_6al_4v.webp" alt="" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">TI-6AL-4V / GRADE 5</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Hợp kim Titan siêu bền</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Tỷ số bền/trọng lượng cao, chịu nhiệt và kháng hóa chất cho bán dẫn, y tế.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_05_engineering_plastics_peek_esd.webp" alt="" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">PEEK / POM-C / ESD</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Nhựa kỹ thuật &amp; ESD</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Ổn định kích thước, cách điện và chống tĩnh điện cho đồ gá test PCB.</p>
                      </div>
                    </article>
                  </div>
                </div>
              </div>

              <!-- Column 2 (Right): Scrolls Up Continuously -->
              <div class="hidden sm:block mat-marquee-col h-full overflow-hidden">
                <div class="mat-marquee-track mat-scroll-up">
                  <!-- Group A -->
                  <div class="flex flex-col gap-4 pb-4">
                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_02_stainless_sus304_316l.webp" alt="Thép không gỉ Inox SUS304 và SUS316" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">SUS304 / SUS316L</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Inox vi sinh &amp; Chịu ăn mòn</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Độ bóng cao, đáp ứng chuẩn sạch cho dây chuyền thực phẩm và dược phẩm.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_06_brass_copper_c3604_c1100.webp" alt="Đồng thau C3604 và đồng đỏ C1100 dẫn điện" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">C3604 / C1100</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Đồng thau &amp; Đồng đỏ dẫn điện</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Dẫn điện, tản nhiệt tốt và giảm ma sát cho bạc lót, thanh cái, đầu nối.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_07_hardened_sus440c_17_4ph.webp" alt="Thép không gỉ tôi cứng SUS440C và 17-4PH" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">SUS440C / 17-4PH</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Thép không gỉ tôi cứng</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Đạt độ cứng 58–60 HRC sau nhiệt luyện, chống gỉ cho trục dẫn hướng và van.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_08_ductile_iron_adc12_casting.webp" alt="Gang cầu FCD450 và nhôm đúc áp lực ADC12" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">FCD450 / ADC12</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Gang cầu &amp; Nhôm đúc áp lực</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Gia công tinh vỏ hộp số, bệ máy giảm rung chấn với độ đồng tâm chuẩn CMM.</p>
                      </div>
                    </article>
                  </div>
                  <!-- Group B (Seamless Loop Clone) -->
                  <div class="flex flex-col gap-4 pb-4" aria-hidden="true">
                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_02_stainless_sus304_316l.webp" alt="" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">SUS304 / SUS316L</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Inox vi sinh &amp; Chịu ăn mòn</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Độ bóng cao, đáp ứng chuẩn sạch cho dây chuyền thực phẩm và dược phẩm.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_06_brass_copper_c3604_c1100.webp" alt="" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">C3604 / C1100</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Đồng thau &amp; Đồng đỏ dẫn điện</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Dẫn điện, tản nhiệt tốt và giảm ma sát cho bạc lót, thanh cái, đầu nối.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_07_hardened_sus440c_17_4ph.webp" alt="" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">SUS440C / 17-4PH</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Thép không gỉ tôi cứng</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Đạt độ cứng 58–60 HRC sau nhiệt luyện, chống gỉ cho trục dẫn hướng và van.</p>
                      </div>
                    </article>

                    <article class="bg-graphite-elevated text-warm-ivory border border-steel-border-dark rounded-sm overflow-hidden shadow-lg shrink-0">
                      <div class="aspect-[16/10] bg-graphite-elevated overflow-hidden">
                        <img src="/assets/imgs/prod_material_08_ductile_iron_adc12_casting.webp" alt="" class="w-full h-full object-cover object-center">
                      </div>
                      <div class="p-4">
                        <span class="font-mono text-label-sm text-dark-primary block mb-1" data-design-text-token="label-sm">FCD450 / ADC12</span>
                        <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mb-1" data-design-text-token="headline-sm">Gang cầu &amp; Nhôm đúc áp lực</h3>
                        <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Gia công tinh vỏ hộp số, bệ máy giảm rung chấn với độ đồng tâm chuẩn CMM.</p>
                      </div>
                    </article>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
</main>` as const;
