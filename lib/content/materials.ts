export const materialsMainHtml = `<main id="top" class="min-h-[1024px]">

    <!-- HERO: METALLURGY & SURFACE ENGINEERING (GRAPHITE) -->
    <section class="relative bg-graphite text-warm-ivory overflow-hidden border-b border-steel-border-dark min-h-[560px] lg:min-h-[610px] flex flex-col lg:flex-row lg:items-center">
      <!-- Layered Background Photo + Grid -->
      <div class="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img src="/assets/imgs/prod_material_03_alloy_steel_scm440_skd11.webp" alt="Phôi thép hợp kim và nhôm hàng không tại kho vật liệu Hưng Việt" class="w-full h-full object-cover object-center opacity-20">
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
          <img src="/assets/imgs/prod_material_01_aluminum_al6061_al7075.webp" alt="Chi tiết nhôm hàng không xử lý Anodize đen chính xác cao" class="w-full h-full object-cover object-center">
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
          <span class="font-mono text-label-sm text-dark-primary block leading-tight" data-design-text-token="label-sm">MATERIALS &amp; SURFACE // 2026</span>
          <span class="font-mono text-label-sm text-warm-ivory/90 block leading-tight mt-0.5" data-design-text-token="label-sm">CO/CQ 100% • ROHS • REACH</span>
        </div>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-16 w-full">
        <div class="max-w-xl flex flex-col gap-gutter-md">
          <div class="flex items-center gap-3">
            <span class="w-6 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">VẬT LIỆU CHUẨN QUỐC TẾ &amp; XỬ LÝ BỀ MẶT</span>
          </div>

          <h1 class="font-display font-extrabold text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance" data-design-text-token="display-lg">
            ĐA DẠNG HỢP KIM.<br>
            <span class="text-dark-primary">CHUẨN MỰC BỀ MẶT.</span>
          </h1>

          <p class="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-lg" data-design-text-token="body-md">
            Mọi lô phôi kim loại và nhựa kỹ thuật tại Hưng Việt đều nhập khẩu trực tiếp từ Nhật Bản, Hàn Quốc và EU — kiểm định quang phổ OES đầu vào và xử lý bề mặt khép kín đạt chuẩn FDI.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <a href="#danh-muc-vat-lieu" data-gear-color="#A43700" class="btn-gear-solid inline-flex items-center gap-2 px-6 py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors">
              <span data-design-text-token="label-lg">TRA CỨU KHO VẬT LIỆU</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_downward</span>
            </a>
            <a href="#xu-ly-be-mat" class="btn-gear-outline inline-flex items-center gap-2 px-5 py-3 border border-steel-border-dark bg-graphite-elevated/90 text-warm-ivory font-label text-label-lg rounded-sm">
              <span data-design-text-token="label-lg">CÔNG NGHỆ MẠ &amp; NHIỆT LUYỆN</span>
            </a>
          </div>

          <!-- Compact KPI Row -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 mt-2 border-t border-steel-border-dark/80">
            <div>
              <span class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums block">35+</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant">Mã hợp kim &amp; nhựa</span>
            </div>
            <div>
              <span class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums block">100%</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant">Chứng chỉ CO/CQ</span>
            </div>
            <div>
              <span class="font-display font-bold text-headline-sm text-dark-primary tabular-nums block">12+</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant">Công nghệ bề mặt</span>
            </div>
            <div>
              <span class="font-display font-bold text-headline-sm text-warm-ivory tabular-nums block">500h+</span>
              <span class="font-body text-body-sm text-dark-on-surface-variant">Test phun muối NSS</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 1. KHO VẬT LIỆU CHUẨN B2B (WARM IVORY) -->
    <section id="danh-muc-vat-lieu" class="relative bg-warm-ivory text-graphite py-section-mobile lg:py-20 border-b border-steel-border overflow-hidden">
      <div class="absolute inset-0 z-0 blueprint-grid-light pointer-events-none" aria-hidden="true"></div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="flex flex-col gap-6 mb-10">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div class="max-w-2xl">
              <div class="flex items-center gap-2.5 mb-2">
                <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
                <span class="font-mono text-label-sm text-light-primary font-semibold uppercase tracking-wider" data-design-text-token="label-sm">RAW MATERIAL CATALOG // MILL TEST CERTIFIED</span>
              </div>
              <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
                Danh mục phôi <span class="text-light-primary">kim loại &amp; nhựa kỹ thuật.</span>
              </h2>
            </div>
            <p class="font-body text-body-sm text-light-on-surface-variant max-w-md" data-design-text-token="body-sm">
              Chọn nhóm vật liệu để xem thông số cơ lý, độ cứng, chuẩn tương đương JIS / ASTM / DIN và ứng dụng gia công thực tế.
            </p>
          </div>

          <!-- Filter Tabs Row -->
          <div class="flex flex-wrap items-center gap-2.5" role="group" aria-label="Lọc nhóm vật liệu">
            <button type="button" data-matfilter="all" class="mat-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-industrial-orange text-graphite font-mono text-label-sm font-semibold transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">apps</span>
              <span>Tất cả (08)</span>
            </button>
            <button type="button" data-matfilter="aluminum" class="mat-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white border border-steel-border text-light-on-surface-variant hover:border-industrial-orange hover:text-graphite font-mono text-label-sm transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">layers</span>
              <span>Nhôm hợp kim</span>
            </button>
            <button type="button" data-matfilter="steel" class="mat-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white border border-steel-border text-light-on-surface-variant hover:border-industrial-orange hover:text-graphite font-mono text-label-sm transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">hardware</span>
              <span>Thép hợp kim &amp; Khuôn</span>
            </button>
            <button type="button" data-matfilter="inox" class="mat-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white border border-steel-border text-light-on-surface-variant hover:border-industrial-orange hover:text-graphite font-mono text-label-sm transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">shield</span>
              <span>Inox &amp; Titan</span>
            </button>
            <button type="button" data-matfilter="copper_plastic" class="mat-filter shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white border border-steel-border text-light-on-surface-variant hover:border-industrial-orange hover:text-graphite font-mono text-label-sm transition-colors">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">bolt</span>
              <span>Đồng &amp; Nhựa kỹ thuật</span>
            </button>
          </div>
        </div>

        <!-- 8-Item Material Cards Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <!-- MAT 1: AL6061-T6 / AL7075 -->
          <article data-mgroup="aluminum" class="mat-card group flex flex-col sm:flex-row bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm hover:border-industrial-orange">
            <div class="relative sm:w-40 md:w-44 shrink-0 h-44 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mat-card-photo">
              <img src="/assets/imgs/prod_material_01_aluminum_al6061_al7075.webp" alt="Nhôm hàng không AL6061-T6 và AL7075 xử lý Anodize" class="mat-card-img w-full h-full object-cover transition-transform duration-500 ease-out" loading="lazy">
            </div>
            <div class="flex-1 p-5 flex flex-col justify-between gap-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">NHÔM HÀNG KHÔNG • JIS / ASTM</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">AL6061-T6 / AL7075-T651</h3>
                </div>
                <span class="font-mono text-label-sm px-2 py-0.5 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold shrink-0">CO/CQ</span>
              </div>
              <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Tỷ trọng nhẹ 2.7–2.8 g/cm³, tản nhiệt tốt, ổn định kích thước sau phay hốc sâu và lý tưởng cho Anodize đen/bạc.
              </p>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-steel-border text-body-sm">
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">GIỚI HẠN BỀN</span>
                  <span class="text-graphite font-semibold tabular-nums">310 – 572 MPa</span>
                </div>
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐỘ CỨNG / XỬ LÝ</span>
                  <span class="text-light-primary font-semibold tabular-nums">95–150 HB • Anodize</span>
                </div>
              </div>
            </div>
          </article>

          <!-- MAT 2: AL5052 / A5083 -->
          <article data-mgroup="aluminum" class="mat-card group flex flex-col sm:flex-row bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm hover:border-industrial-orange">
            <div class="relative sm:w-40 md:w-44 shrink-0 h-44 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mat-card-photo">
              <img src="/assets/imgs/prod_material_08_ductile_iron_adc12_casting.webp" alt="Nhôm tấm kết cấu AL5052 và A5083" class="mat-card-img w-full h-full object-cover transition-transform duration-500 ease-out" loading="lazy">
            </div>
            <div class="flex-1 p-5 flex flex-col justify-between gap-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">NHÔM TẤM &amp; CHỐNG ĂN MÒN</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">AL5052-H32 / A5083-O</h3>
                </div>
                <span class="font-mono text-label-sm px-2 py-0.5 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold shrink-0">ROHS</span>
              </div>
              <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Khả năng hàn, chấn gấp và chống ăn mòn muối biển vượt trội — dùng cho vỏ tủ điện, mặt bích và đồ gá bán dẫn.
              </p>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-steel-border text-body-sm">
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">GIỚI HẠN BỀN</span>
                  <span class="text-graphite font-semibold tabular-nums">228 – 315 MPa</span>
                </div>
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">ỨNG DỤNG</span>
                  <span class="text-light-primary font-semibold">Vỏ máy, tấm đế Jig</span>
                </div>
              </div>
            </div>
          </article>

          <!-- MAT 3: SCM440 / S45C -->
          <article data-mgroup="steel" class="mat-card group flex flex-col sm:flex-row bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm hover:border-industrial-orange">
            <div class="relative sm:w-40 md:w-44 shrink-0 h-44 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mat-card-photo">
              <img src="/assets/imgs/prod_material_03_alloy_steel_scm440_skd11.webp" alt="Thép hợp kim SCM440 và S45C mạ Niken" class="mat-card-img w-full h-full object-cover transition-transform duration-500 ease-out" loading="lazy">
            </div>
            <div class="flex-1 p-5 flex flex-col justify-between gap-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">THÉP HỢP KIM CHỊU TẢI • JIS G4053</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">SCM440 / S45C / S50C</h3>
                </div>
                <span class="font-mono text-label-sm px-2 py-0.5 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold shrink-0">CO/CQ</span>
              </div>
              <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Độ bền kéo và chống mỏi xoắn cao, tôi cao tần hoặc thấm nitơ đạt 50–58 HRC cho trục truyền động, bánh răng, khớp nối.
              </p>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-steel-border text-body-sm">
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐỘ CỨNG SAU NHIỆT</span>
                  <span class="text-graphite font-semibold tabular-nums">28 – 58 HRC</span>
                </div>
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">XỬ LÝ BỀ MẶT</span>
                  <span class="text-light-primary font-semibold">Mạ Niken, Nhuộm đen</span>
                </div>
              </div>
            </div>
          </article>

          <!-- MAT 4: SKD11 / SKD61 -->
          <article data-mgroup="steel" class="mat-card group flex flex-col sm:flex-row bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm hover:border-industrial-orange">
            <div class="relative sm:w-40 md:w-44 shrink-0 h-44 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mat-card-photo">
              <img src="/assets/imgs/prod_material_07_hardened_sus440c_17_4ph.webp" alt="Thép làm khuôn SKD11 và SKD61" class="mat-card-img w-full h-full object-cover transition-transform duration-500 ease-out" loading="lazy">
            </div>
            <div class="flex-1 p-5 flex flex-col justify-between gap-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">THÉP DỤNG CỤ &amp; KHUÔN • HITACHI / DAIDO</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">SKD11 / SKD61 / DC53</h3>
                </div>
                <span class="font-mono text-label-sm px-2 py-0.5 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold shrink-0">VACUUM</span>
              </div>
              <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Chống mài mòn cực cao, ít biến dạng khi tôi chân không — chuyên gia công chày cối dập nguội, khuôn đúc áp lực và dao cắt.
              </p>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-steel-border text-body-sm">
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐỘ CỨNG CHÂN KHÔNG</span>
                  <span class="text-graphite font-semibold tabular-nums">58 – 62 HRC</span>
                </div>
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">GIA CÔNG TINH</span>
                  <span class="text-light-primary font-semibold">Wire EDM • Mài phẳng</span>
                </div>
              </div>
            </div>
          </article>

          <!-- MAT 5: SUS304 / SUS316L -->
          <article data-mgroup="inox" class="mat-card group flex flex-col sm:flex-row bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm hover:border-industrial-orange">
            <div class="relative sm:w-40 md:w-44 shrink-0 h-44 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mat-card-photo">
              <img src="/assets/imgs/prod_material_02_stainless_sus304_316l.webp" alt="Thép không gỉ SUS304 và SUS316L" class="mat-card-img w-full h-full object-cover transition-transform duration-500 ease-out" loading="lazy">
            </div>
            <div class="flex-1 p-5 flex flex-col justify-between gap-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">THÉP KHÔNG GỈ • JIS G4303</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">SUS304 / SUS316L / SUS440C</h3>
                </div>
                <span class="font-mono text-label-sm px-2 py-0.5 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold shrink-0">FDA / ISO</span>
              </div>
              <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Kháng hóa chất, axit và oxy hóa trong phòng sạch bán dẫn, thực phẩm, y tế; SUS440C đạt độ cứng 58 HRC cho bạc đạn.
              </p>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-steel-border text-body-sm">
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">HÀM LƯỢNG CR/NI</span>
                  <span class="text-graphite font-semibold tabular-nums">18% Cr • 8–12% Ni</span>
                </div>
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">XỬ LÝ BỀ MẶT</span>
                  <span class="text-light-primary font-semibold">Passivation • Điện hóa</span>
                </div>
              </div>
            </div>
          </article>

          <!-- MAT 6: TITANIUM TI-6AL-4V -->
          <article data-mgroup="inox" class="mat-card group flex flex-col sm:flex-row bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm hover:border-industrial-orange">
            <div class="relative sm:w-40 md:w-44 shrink-0 h-44 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mat-card-photo">
              <img src="/assets/imgs/prod_material_04_titanium_ti_6al_4v.webp" alt="Chi tiết hợp kim Titan Ti-6Al-4V gia công 5 trục" class="mat-card-img w-full h-full object-cover transition-transform duration-500 ease-out" loading="lazy">
            </div>
            <div class="flex-1 p-5 flex flex-col justify-between gap-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">HỢP KIM TITAN • ASTM B348</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Ti-6Al-4V (Grade 5)</h3>
                </div>
                <span class="font-mono text-label-sm px-2 py-0.5 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold shrink-0">AERO/MED</span>
              </div>
              <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Siêu bền, nhẹ hơn thép 45%, tương thích sinh học và chịu nhiệt đến 400°C — gia công với tưới nguội áp suất cao 70 bar.
              </p>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-steel-border text-body-sm">
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">GIỚI HẠN BỀN</span>
                  <span class="text-graphite font-semibold tabular-nums">950 MPa • 4.43 g/cm³</span>
                </div>
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">DUNG SAI KIỂM SOÁT</span>
                  <span class="text-light-primary font-semibold tabular-nums">±0.005 mm</span>
                </div>
              </div>
            </div>
          </article>

          <!-- MAT 7: BRASS & COPPER -->
          <article data-mgroup="copper_plastic" class="mat-card group flex flex-col sm:flex-row bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm hover:border-industrial-orange">
            <div class="relative sm:w-40 md:w-44 shrink-0 h-44 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mat-card-photo">
              <img src="/assets/imgs/prod_material_06_brass_copper_c3604_c1100.webp" alt="Đồng thau C3604 và đồng đỏ C1100" class="mat-card-img w-full h-full object-cover transition-transform duration-500 ease-out" loading="lazy">
            </div>
            <div class="flex-1 p-5 flex flex-col justify-between gap-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">ĐỒNG DẪN ĐIỆN &amp; TẢN NHIỆT • JIS H3250</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Đồng C3604 / C1100</h3>
                </div>
                <span class="font-mono text-label-sm px-2 py-0.5 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold shrink-0">IACS 100%</span>
              </div>
              <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Dẫn điện và dẫn nhiệt tối ưu, cắt gọt tốc độ cao trên máy tiện Swiss-Type cho đầu cos, cực điện cực EDM và van khí nén.
              </p>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-steel-border text-body-sm">
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐỘ DẪN ĐIỆN</span>
                  <span class="text-graphite font-semibold tabular-nums">28 – 101% IACS</span>
                </div>
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">XỬ LÝ BỀ MẶT</span>
                  <span class="text-light-primary font-semibold">Mạ Thiếc, Bạc, Niken</span>
                </div>
              </div>
            </div>
          </article>

          <!-- MAT 8: ENGINEERING PLASTICS -->
          <article data-mgroup="copper_plastic" class="mat-card group flex flex-col sm:flex-row bg-white border border-steel-border rounded-sm overflow-hidden shadow-sm hover:border-industrial-orange">
            <div class="relative sm:w-40 md:w-44 shrink-0 h-44 sm:h-auto overflow-hidden bg-graphite border-b sm:border-b-0 sm:border-r border-steel-border mat-card-photo">
              <img src="/assets/imgs/prod_material_05_engineering_plastics_peek_esd.webp" alt="Nhựa kỹ thuật POM, PEEK, Bakelite và MC Nylon" class="mat-card-img w-full h-full object-cover transition-transform duration-500 ease-out" loading="lazy">
            </div>
            <div class="flex-1 p-5 flex flex-col justify-between gap-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">NHỰA KỸ THUẬT &amp; CHỐNG TĨNH ĐIỆN</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">POM / PEEK / Bakelite ESD</h3>
                </div>
                <span class="font-mono text-label-sm px-2 py-0.5 bg-warm-ivory border border-steel-border rounded-sm text-graphite font-semibold shrink-0">ESD 10⁶Ω</span>
              </div>
              <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Cách điện, chịu nhiệt liên tục tới 250°C (PEEK) và chống tĩnh điện cho khay test IC, đồ gá SMT và con lăn không ma sát.
              </p>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-steel-border text-body-sm">
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">NHIỆT ĐỘ LÀM VIỆC</span>
                  <span class="text-graphite font-semibold tabular-nums">-40°C đến +250°C</span>
                </div>
                <div>
                  <span class="font-mono text-label-sm text-light-on-surface-variant block">DUNG SAI PHAY NHỰA</span>
                  <span class="text-light-primary font-semibold tabular-nums">±0.015 mm</span>
                </div>
              </div>
            </div>
          </article>

        </div>
      </div>
    </section>

    <!-- 2. SURFACE TREATMENT & HEAT TREATMENT (WHITE CAD TECHNICAL DRAWING SHEET) -->
    <section id="xu-ly-be-mat" class="relative bg-white text-graphite py-section-mobile lg:py-20 border-b border-steel-border overflow-hidden">
      <div class="absolute inset-0 z-0 blueprint-grid-light pointer-events-none opacity-60" aria-hidden="true"></div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div class="max-w-2xl">
            <div class="flex items-center gap-2.5 mb-2">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider font-semibold" data-design-text-token="label-sm">SURFACE &amp; THERMAL ENGINEERING // IN-HOUSE + PARTNER</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              Xử lý bề mặt &amp; <span class="text-light-primary">nhiệt luyện chuẩn kỹ thuật.</span>
            </h2>
          </div>
          <p class="font-body text-body-sm text-light-on-surface-variant max-w-md" data-design-text-token="body-sm">
            Hồ sơ kỹ thuật đối chiếu ảnh thực tế sau hoàn thiện và bản vẽ tiết diện, dung sai lớp phủ theo từng công nghệ.
          </p>
        </div>

        <!-- Unified CAD Engineering Drawing Sheet -->
        <div class="bg-white border-2 border-graphite rounded-sm shadow-sm overflow-hidden">
          <!-- CAD Drawing Sheet Header Bar -->
          <div class="bg-warm-ivory/60 border-b border-graphite px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-label-sm text-graphite">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-semibold">BẢN VẼ KỸ THUẬT // XỬ LÝ BỀ MẶT &amp; NHIỆT LUYỆN</span>
            </div>
            <div class="flex items-center gap-4 text-light-on-surface-variant tabular-nums">
              <span id="surf-dwg-no">DWG: HV-SURF-01</span>
              <span class="hidden sm:inline">UNIT: mm / µm</span>
              <span class="hidden sm:inline">ISO 2768-mK</span>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12">
            <!-- Left 4 Cols: Minimal CAD Index Tabs -->
            <div class="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-graphite divide-y divide-steel-border bg-white flex flex-col">
              <button type="button" data-surf="anodize" class="surf-tab text-left px-5 py-4 bg-warm-ivory/70 border-l-4 border-l-industrial-orange transition-colors flex items-center justify-between gap-3">
                <div>
                  <span class="surf-tab-code font-mono text-label-sm text-light-primary font-semibold block">01 // DWG-ANODIZE</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Anodize Cứng &amp; Màu</h3>
                </div>
                <span class="surf-tab-arrow material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">arrow_forward</span>
              </button>

              <button type="button" data-surf="nickel" class="surf-tab text-left px-5 py-4 bg-white hover:bg-warm-ivory/40 border-l-4 border-l-transparent transition-colors flex items-center justify-between gap-3">
                <div>
                  <span class="surf-tab-code font-mono text-label-sm text-light-on-surface-variant font-semibold block">02 // DWG-NICKEL</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Mạ Niken Hóa &amp; Crom Cứng</h3>
                </div>
                <span class="surf-tab-arrow material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0" aria-hidden="true">arrow_forward</span>
              </button>

              <button type="button" data-surf="heat" class="surf-tab text-left px-5 py-4 bg-white hover:bg-warm-ivory/40 border-l-4 border-l-transparent transition-colors flex items-center justify-between gap-3">
                <div>
                  <span class="surf-tab-code font-mono text-label-sm text-light-on-surface-variant font-semibold block">03 // DWG-HEAT</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Nhiệt Luyện Chân Không</h3>
                </div>
                <span class="surf-tab-arrow material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0" aria-hidden="true">arrow_forward</span>
              </button>

              <button type="button" data-surf="passivate" class="surf-tab text-left px-5 py-4 bg-white hover:bg-warm-ivory/40 border-l-4 border-l-transparent transition-colors flex items-center justify-between gap-3">
                <div>
                  <span class="surf-tab-code font-mono text-label-sm text-light-on-surface-variant font-semibold block">04 // DWG-PASSIVATE</span>
                  <h3 class="font-headline font-bold text-headline-sm text-graphite mt-0.5" data-design-text-token="headline-sm">Thụ Động Hóa &amp; Điện Hóa</h3>
                </div>
                <span class="surf-tab-arrow material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0" aria-hidden="true">arrow_forward</span>
              </button>

              <!-- Drawing Sheet Stamp / Verification Note -->
              <div class="mt-auto p-5 bg-warm-ivory/35 border-t border-steel-border hidden lg:block">
                <div class="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant mb-1">
                  <span>INSPECTION METHOD</span>
                  <span class="text-graphite font-semibold">X-RAY / HV / B117</span>
                </div>
                <p class="font-body text-body-sm text-light-on-surface-variant">
                  Mọi lô hàng xử lý bề mặt đều đo kiểm chiều dày lớp phủ bằng tia X không phá hủy và test phun muối định kỳ.
                </p>
              </div>
            </div>

            <!-- Right 8 Cols: Dual Real Photo + Detailed CAD Technical Drawing + Compact Specs Below -->
            <div class="lg:col-span-8 p-5 sm:p-6 bg-white relative overflow-hidden">
              <!-- CAD Skeleton Overlay (slides left-to-right during tab switch) -->
              <div id="surf-skeleton" class="hidden pointer-events-none absolute inset-0 p-5 sm:p-6 bg-white z-20 flex flex-col justify-between gap-5" aria-hidden="true">
                <div class="flex items-center justify-between border-b border-steel-border pb-3">
                  <div class="space-y-2">
                    <div class="h-3 w-44 rounded-sm surf-shimmer-bar"></div>
                    <div class="h-6 w-64 rounded-sm surf-shimmer-bar"></div>
                  </div>
                  <div class="h-7 w-24 rounded-sm surf-shimmer-bar"></div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                  <div class="border border-steel-border p-3.5 flex flex-col justify-between gap-3">
                    <div class="h-3 w-32 rounded-sm surf-shimmer-bar"></div>
                    <div class="h-48 w-full rounded-sm surf-shimmer-bar"></div>
                    <div class="h-3 w-40 rounded-sm surf-shimmer-bar"></div>
                  </div>
                  <div class="border border-steel-border p-3.5 flex flex-col justify-between gap-3">
                    <div class="h-3 w-36 rounded-sm surf-shimmer-bar"></div>
                    <div class="h-48 w-full rounded-sm surf-shimmer-bar"></div>
                    <div class="h-3 w-44 rounded-sm surf-shimmer-bar"></div>
                  </div>
                </div>
                <div class="border-t border-steel-border pt-4 space-y-3">
                  <div class="h-4 w-5/6 rounded-sm surf-shimmer-bar"></div>
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div class="h-14 rounded-sm surf-shimmer-bar"></div>
                    <div class="h-14 rounded-sm surf-shimmer-bar"></div>
                    <div class="h-14 rounded-sm surf-shimmer-bar"></div>
                    <div class="h-14 rounded-sm surf-shimmer-bar"></div>
                  </div>
                </div>
              </div>

              <!-- Animated Content Wrapper -->
              <div id="surf-panel-content" class="flex flex-col justify-between gap-5">
                <!-- Sheet Title Row -->
                <div class="surf-reveal-1 flex flex-wrap items-center justify-between gap-2 border-b border-steel-border pb-3">
                  <div>
                    <span id="surf-code" class="font-mono text-label-sm text-light-primary font-semibold block" data-design-text-token="label-sm">PROCESS // ANODIZE TYPE II &amp; III</span>
                    <h3 id="surf-title" class="font-headline font-bold text-headline-md text-graphite mt-0.5" data-design-text-token="headline-md">Anodize Cứng &amp; Màu (MIL-A-8625)</h3>
                  </div>
                  <span id="surf-std" class="font-mono text-label-sm px-3 py-1 bg-graphite text-warm-ivory rounded-sm tabular-nums">MIL-A-8625F</span>
                </div>

                <!-- Dual Panel: Real Part Photo + Detailed CAD Technical Drawing -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                  <!-- Panel A: Real Studio Photo -->
                  <div class="surf-reveal-2 border border-steel-border bg-white p-3.5 flex flex-col justify-between relative">
                    <div class="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant border-b border-steel-border/70 pb-2 mb-2">
                      <span class="font-semibold text-graphite">01. ẢNH THỰC TẾ</span>
                      <span>ACTUAL FINISH</span>
                    </div>
                    <div class="flex-1 flex items-center justify-center py-2">
                      <img id="surf-stage-img" src="/assets/imgs/surface_01_hard_anodize_mil_a_8625.webp" alt="Chi tiết nhôm CNC sau xử lý Anodize cứng màu đen và titan chuẩn MIL-A-8625" class="w-full max-h-[230px] object-contain mix-blend-multiply">
                    </div>
                    <div class="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant border-t border-steel-border/70 pt-2 mt-2">
                      <span>SURFACE PHOTO</span>
                      <span id="surf-photo-mat" class="text-graphite font-medium">AL6061-T6 / AL7075</span>
                    </div>
                  </div>

                  <!-- Panel B: Detailed CAD Technical Drawing (Switches per Tab) -->
                  <div class="surf-reveal-3 border border-steel-border bg-white p-3.5 flex flex-col justify-between relative">
                    <div class="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant border-b border-steel-border/70 pb-2 mb-2">
                      <span class="font-semibold text-graphite">02. BẢN VẼ KỸ THUẬT</span>
                      <span>SECTION A-A • 1:1</span>
                    </div>

                    <div class="flex-1 flex items-center justify-center">
                      <!-- DWG 01: ANODIZE -->
                      <svg id="cad-dwg-anodize" viewBox="0 0 380 250" class="cad-dwg w-full h-auto" role="img" aria-label="Bản vẽ kỹ thuật tiết diện lớp Anodize trên khối nhôm tản nhiệt">
                        <defs>
                          <pattern id="hatch-al" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                            <line x1="0" y1="0" x2="0" y2="6" stroke="#87918A" stroke-width="0.9"></line>
                          </pattern>
                        </defs>
                        <!-- Subtle CAD Grid -->
                        <g stroke="#E5E4DD" stroke-width="0.6">
                          <line x1="0" y1="50" x2="380" y2="50"></line><line x1="0" y1="100" x2="380" y2="100"></line><line x1="0" y1="150" x2="380" y2="150"></line><line x1="0" y1="200" x2="380" y2="200"></line>
                          <line x1="76" y1="0" x2="76" y2="250"></line><line x1="152" y1="0" x2="152" y2="250"></line><line x1="228" y1="0" x2="228" y2="250"></line><line x1="304" y1="0" x2="304" y2="250"></line>
                        </g>
                        <!-- Centerline -->
                        <line x1="190" y1="18" x2="190" y2="215" stroke="#F26A38" stroke-width="0.9" stroke-dasharray="10 3 2 3"></line>
                        <!-- Main Housing Cross-Section with Cooling Fins -->
                        <path d="M72 64 H270 V80 H298 V92 H270 V106 H298 V118 H270 V132 H298 V144 H270 V168 H72 Z" fill="url(#hatch-al)" stroke="#171C1A" stroke-width="1.6"></path>
                        <!-- Inner Bore & Threads -->
                        <rect x="116" y="64" width="64" height="58" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                        <line x1="112" y1="64" x2="112" y2="122" stroke="#171C1A" stroke-width="0.8" stroke-dasharray="3 2"></line>
                        <line x1="184" y1="64" x2="184" y2="122" stroke="#171C1A" stroke-width="0.8" stroke-dasharray="3 2"></line>
                        <!-- Hard Anodize Oxide Layer Highlight -->
                        <path d="M70 62 H272 V78 H300 V94 H272 V104 H300 V120 H272 V130 H300 V146 H272 V170 H70 Z" fill="none" stroke="#F26A38" stroke-width="2.2"></path>
                        <!-- Dimension Lines -->
                        <line x1="72" y1="42" x2="270" y2="42" stroke="#171C1A" stroke-width="1"></line>
                        <line x1="72" y1="36" x2="72" y2="60" stroke="#171C1A" stroke-width="0.8"></line>
                        <line x1="270" y1="36" x2="270" y2="60" stroke="#171C1A" stroke-width="0.8"></line>
                        <text x="171" y="37" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">85.0 ±0.02</text>
                        <!-- Callouts -->
                        <polyline points="298,86 322,62 368,62" fill="none" stroke="#F26A38" stroke-width="1.2"></polyline>
                        <circle cx="298" cy="86" r="3" fill="#F26A38"></circle>
                        <text x="324" y="57" fill="#C44113" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">10–50 µm</text>
                        <text x="324" y="74" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="8.5">Al2O3 LAYER</text>

                        <polyline points="148,122 148,195 232,195" fill="none" stroke="#171C1A" stroke-width="1.1"></polyline>
                        <circle cx="148" cy="122" r="3" fill="#171C1A"></circle>
                        <text x="236" y="192" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">400–550 HV</text>
                        <text x="236" y="204" fill="#525B55" font-family="JetBrains Mono, monospace" font-size="8.5">ASTM B117: 336h+</text>

                        <text x="16" y="234" fill="#525B55" font-family="JetBrains Mono, monospace" font-size="9">TYPE II / III • ĐEN, BẠC, TITAN • M12×1.75-6H</text>
                      </svg>

                      <!-- DWG 02: NICKEL -->
                      <svg id="cad-dwg-nickel" viewBox="0 0 380 250" class="cad-dwg hidden w-full h-auto" role="img" aria-label="Bản vẽ kỹ thuật mạ Niken hóa trên khối van và bạc trục">
                        <defs>
                          <pattern id="hatch-ni" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                            <line x1="0" y1="0" x2="0" y2="6" stroke="#87918A" stroke-width="0.9"></line>
                          </pattern>
                        </defs>
                        <g stroke="#E5E4DD" stroke-width="0.6">
                          <line x1="0" y1="50" x2="380" y2="50"></line><line x1="0" y1="100" x2="380" y2="100"></line><line x1="0" y1="150" x2="380" y2="150"></line><line x1="0" y1="200" x2="380" y2="200"></line>
                          <line x1="76" y1="0" x2="76" y2="250"></line><line x1="152" y1="0" x2="152" y2="250"></line><line x1="228" y1="0" x2="228" y2="250"></line><line x1="304" y1="0" x2="304" y2="250"></line>
                        </g>
                        <!-- Valve Block Cross-Section -->
                        <rect x="48" y="64" width="160" height="104" fill="url(#hatch-ni)" stroke="#171C1A" stroke-width="1.6"></rect>
                        <rect x="86" y="88" width="122" height="56" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                        <line x1="36" y1="116" x2="332" y2="116" stroke="#F26A38" stroke-width="0.9" stroke-dasharray="10 3 2 3"></line>
                        <!-- Cylindrical Sleeve -->
                        <rect x="234" y="76" width="84" height="80" fill="url(#hatch-ni)" stroke="#171C1A" stroke-width="1.6"></rect>
                        <rect x="234" y="96" width="84" height="40" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                        <!-- Electroless Uniform Coating Outline -->
                        <rect x="46" y="62" width="164" height="108" fill="none" stroke="#F26A38" stroke-width="2"></rect>
                        <rect x="232" y="74" width="88" height="84" fill="none" stroke="#F26A38" stroke-width="2"></rect>
                        <!-- Dimension & Callouts -->
                        <line x1="234" y1="48" x2="318" y2="48" stroke="#171C1A" stroke-width="1"></line>
                        <text x="276" y="42" text-anchor="middle" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">Ø42 H7</text>

                        <polyline points="142,88 142,50 185,50" fill="none" stroke="#F26A38" stroke-width="1.2"></polyline>
                        <circle cx="142" cy="88" r="3" fill="#F26A38"></circle>
                        <text x="120" y="36" fill="#C44113" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">NI-P: 5–25 µm</text>

                        <polyline points="276,156 276,196 205,196" fill="none" stroke="#171C1A" stroke-width="1.1"></polyline>
                        <circle cx="276" cy="156" r="3" fill="#171C1A"></circle>
                        <text x="72" y="194" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">550–900 HV • 500h+ B117</text>
                        <text x="16" y="234" fill="#525B55" font-family="JetBrains Mono, monospace" font-size="9">ĐỒNG ĐỀU TRONG LỖ SÂU &amp; REN • ASTM B733</text>
                      </svg>

                      <!-- DWG 03: HEAT TREAT -->
                      <svg id="cad-dwg-heat" viewBox="0 0 380 250" class="cad-dwg hidden w-full h-auto" role="img" aria-label="Bản vẽ kỹ thuật trục bánh răng nhiệt luyện chân không">
                        <defs>
                          <pattern id="hatch-ht" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                            <line x1="0" y1="0" x2="0" y2="5" stroke="#87918A" stroke-width="0.9"></line>
                          </pattern>
                        </defs>
                        <g stroke="#E5E4DD" stroke-width="0.6">
                          <line x1="0" y1="50" x2="380" y2="50"></line><line x1="0" y1="100" x2="380" y2="100"></line><line x1="0" y1="150" x2="380" y2="150"></line><line x1="0" y1="200" x2="380" y2="200"></line>
                          <line x1="76" y1="0" x2="76" y2="250"></line><line x1="152" y1="0" x2="152" y2="250"></line><line x1="228" y1="0" x2="228" y2="250"></line><line x1="304" y1="0" x2="304" y2="250"></line>
                        </g>
                        <!-- Spline Shaft & Helical Gear Profile -->
                        <line x1="24" y1="118" x2="356" y2="118" stroke="#F26A38" stroke-width="0.9" stroke-dasharray="10 3 2 3"></line>
                        <rect x="44" y="96" width="292" height="44" fill="url(#hatch-ht)" stroke="#171C1A" stroke-width="1.5"></rect>
                        <!-- Gear Wheel -->
                        <rect x="136" y="48" width="58" height="140" fill="url(#hatch-ht)" stroke="#171C1A" stroke-width="1.7"></rect>
                        <!-- Case Hardened Surface Depth -->
                        <rect x="134" y="46" width="62" height="144" fill="none" stroke="#F26A38" stroke-width="2.2"></rect>
                        <line x1="142" y1="62" x2="188" y2="174" stroke="#171C1A" stroke-width="0.9" stroke-dasharray="4 3"></line>
                        <!-- Callouts -->
                        <polyline points="165,48 165,30 236,30" fill="none" stroke="#F26A38" stroke-width="1.2"></polyline>
                        <circle cx="165" cy="48" r="3" fill="#F26A38"></circle>
                        <text x="240" y="34" fill="#C44113" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">CASE: 0.15–0.4 mm</text>

                        <polyline points="262,96 262,64 294,64" fill="none" stroke="#171C1A" stroke-width="1.1"></polyline>
                        <circle cx="262" cy="96" r="3" fill="#171C1A"></circle>
                        <text x="242" y="80" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">58–62 HRC</text>

                        <text x="24" y="210" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">RUNOUT ≤ 0.008 mm • ĐỘ THẲNG TRỤC CAO</text>
                        <text x="16" y="234" fill="#525B55" font-family="JetBrains Mono, monospace" font-size="9">TÔI CHÂN KHÔNG / THẤM NITƠ • JIS G4404</text>
                      </svg>

                      <!-- DWG 04: PASSIVATION -->
                      <svg id="cad-dwg-passivate" viewBox="0 0 380 250" class="cad-dwg hidden w-full h-auto" role="img" aria-label="Bản vẽ kỹ thuật mặt bích chân không Inox 316L thụ động hóa">
                        <defs>
                          <pattern id="hatch-ss" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                            <line x1="0" y1="0" x2="0" y2="6" stroke="#87918A" stroke-width="0.9"></line>
                          </pattern>
                        </defs>
                        <g stroke="#E5E4DD" stroke-width="0.6">
                          <line x1="0" y1="50" x2="380" y2="50"></line><line x1="0" y1="100" x2="380" y2="100"></line><line x1="0" y1="150" x2="380" y2="150"></line><line x1="0" y1="200" x2="380" y2="200"></line>
                          <line x1="76" y1="0" x2="76" y2="250"></line><line x1="152" y1="0" x2="152" y2="250"></line><line x1="228" y1="0" x2="228" y2="250"></line><line x1="304" y1="0" x2="304" y2="250"></line>
                        </g>
                        <!-- Flange Cross-Section -->
                        <line x1="190" y1="22" x2="190" y2="210" stroke="#F26A38" stroke-width="0.9" stroke-dasharray="10 3 2 3"></line>
                        <path d="M56 120 H148 V70 H232 V120 H324 V162 H56 Z" fill="url(#hatch-ss)" stroke="#171C1A" stroke-width="1.6"></path>
                        <rect x="166" y="70" width="48" height="92" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.4"></rect>
                        <!-- Bolt Holes -->
                        <rect x="84" y="120" width="22" height="42" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.2"></rect>
                        <rect x="274" y="120" width="22" height="42" fill="#FFFFFF" stroke="#171C1A" stroke-width="1.2"></rect>
                        <!-- Passive Oxide Film -->
                        <path d="M54 118 H146 V68 H234 V118 H326 V164 H54 Z" fill="none" stroke="#F26A38" stroke-width="2"></path>
                        <!-- Callouts -->
                        <polyline points="232,90 278,52 356,52" fill="none" stroke="#F26A38" stroke-width="1.2"></polyline>
                        <circle cx="232" cy="90" r="3" fill="#F26A38"></circle>
                        <text x="278" y="46" fill="#C44113" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">Cr2O3: 2–5 nm</text>

                        <polyline points="190,162 190,196 248,196" fill="none" stroke="#171C1A" stroke-width="1.1"></polyline>
                        <circle cx="190" cy="162" r="3" fill="#171C1A"></circle>
                        <text x="252" y="194" fill="#171C1A" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">Ra ≤ 0.2 µm</text>
                        <text x="252" y="206" fill="#525B55" font-family="JetBrains Mono, monospace" font-size="8.5">720h+ B117</text>

                        <text x="16" y="234" fill="#525B55" font-family="JetBrains Mono, monospace" font-size="9">PHÒNG SẠCH Y TẾ / BÁN DẪN • ASTM A967</text>
                      </svg>
                    </div>

                    <div class="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant border-t border-steel-border/70 pt-2 mt-2">
                      <span>TOLERANCE / SECTION</span>
                      <span id="surf-dwg-key" class="text-light-primary font-semibold">10–50 µm • 400–550 HV</span>
                    </div>
                  </div>
                </div>

                <!-- Small Technical Notes & CAD Title Block Spec Strip Below -->
                <div class="surf-reveal-4 border-t border-graphite pt-4 flex flex-col gap-3">
                  <p id="surf-desc" class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Tạo lớp oxit nhôm gốm siêu cứng, cách điện, chống trầy xước (Type II / Type III), kiểm soát độ dày đồng đều trên bề mặt và lỗ ren.
                  </p>

                  <div class="grid grid-cols-2 sm:grid-cols-4 border border-graphite divide-y sm:divide-y-0 sm:divide-x divide-graphite bg-warm-ivory/35">
                    <div class="p-3">
                      <span class="font-mono text-label-sm text-light-on-surface-variant block">CHIỀU DÀY / ĐỘ SÂU</span>
                      <span id="surf-m1" class="font-mono text-mono-md text-graphite font-semibold tabular-nums mt-0.5 block">10 – 50 µm</span>
                    </div>
                    <div class="p-3">
                      <span class="font-mono text-label-sm text-light-on-surface-variant block">ĐỘ CỨNG BỀ MẶT</span>
                      <span id="surf-m2" class="font-mono text-mono-md text-light-primary font-semibold tabular-nums mt-0.5 block">400 – 550 HV</span>
                    </div>
                    <div class="p-3">
                      <span class="font-mono text-label-sm text-light-on-surface-variant block">KHÁNG PHUN MUỐI</span>
                      <span id="surf-m3" class="font-mono text-mono-md text-graphite font-semibold tabular-nums mt-0.5 block">336h+ (ASTM B117)</span>
                    </div>
                    <div class="p-3">
                      <span class="font-mono text-label-sm text-light-on-surface-variant block">MÀU SẮC / HOÀN THIỆN</span>
                      <span id="surf-m4" class="font-body text-body-sm text-graphite font-semibold mt-0.5 block">Đen, Bạc, Titan</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. KIỂM ĐỊNH PHÔI & TRUY XUẤT CO/CQ (WARM IVORY 50/50 SPLIT) -->
    <section id="kiem-dinh-vat-lieu" class="relative bg-warm-ivory text-graphite border-b border-steel-border overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-2 min-h-[512px]">
        <!-- Left 1/2 Width (Dark Graphite): Full-Bleed Visual Proof (QR Traceability + CAD Blueprint) -->
        <div class="relative bg-graphite text-warm-ivory min-h-[420px] lg:min-h-[512px] grid grid-cols-1 sm:grid-cols-2 border-b lg:border-b-0 lg:border-r border-steel-border-dark overflow-hidden">
          <!-- Proof 1: Laser-Etched QR Traceability Part -->
          <div class="relative min-h-[240px] lg:min-h-full overflow-hidden border-b sm:border-b-0 sm:border-r border-steel-border-dark">
            <img src="/assets/imgs/iqc_01_qr_heat_number_traceability.webp" alt="Chi tiết mặt bích Inox CNC khắc laser mã QR truy vết và số lô Heat Number HN-84729-A2" class="w-full h-full object-cover" loading="lazy">
            <div class="absolute inset-x-0 bottom-0 bg-graphite/95 border-t border-steel-border-dark px-4 py-3">
              <span class="font-mono text-label-sm text-dark-primary font-semibold block">MÃ QR TRUY XUẤT SỐ LÔ</span>
              <span class="font-mono text-label-sm text-warm-ivory">Heat No. HN-84729-A2</span>
            </div>
          </div>

          <!-- Proof 2: Detailed CAD Technical Blueprint & Mill Test -->
          <div class="relative min-h-[240px] lg:min-h-full overflow-hidden bg-white">
            <img src="/assets/imgs/iqc_02_mill_test_co_cq_blueprint.webp" alt="Bản vẽ kỹ thuật 2D CAD chi tiết khối van với dung sai hình học GD&amp;T và kiểm soát chất lượng đầu vào" class="w-full h-full object-cover" loading="lazy">
            <div class="absolute inset-x-0 bottom-0 bg-graphite/95 border-t border-steel-border-dark px-4 py-3">
              <span class="font-mono text-label-sm text-dark-primary font-semibold block">BẢN VẼ &amp; MILL TEST</span>
              <span class="font-mono text-label-sm text-warm-ivory">CO/CQ • ISO 2768-mK</span>
            </div>
          </div>
        </div>

        <!-- Right 1/2 Width (Warm Ivory): CO/CQ & Traceability -->
        <div class="relative bg-warm-ivory text-graphite min-h-[512px] p-6 sm:p-10 lg:p-14 flex flex-col justify-center blueprint-grid-light">
          <div class="max-w-xl flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary font-semibold uppercase tracking-wider" data-design-text-token="label-sm">CHỨNG NHẬN ĐẦU VÀO &amp; TRUY XUẤT NGUỒN GỐC</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              100% phôi có <span class="text-light-primary">CO/CQ &amp; Mill Test.</span>
            </h2>
            <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Mỗi lô phôi trước khi đưa vào gia công đều được gắn mã QR truy xuất số lô (Heat Number), đối chiếu chứng chỉ nhà máy sản xuất và lưu mẫu kiểm nghiệm 10 năm.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="p-4 bg-white border border-steel-border rounded-sm shadow-sm">
                <span class="material-symbols-outlined text-title-md text-light-primary mb-2 block" aria-hidden="true">verified</span>
                <h3 class="font-headline font-bold text-headline-sm text-graphite" data-design-text-token="headline-sm">RoHS &amp; REACH 2.0</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-1" data-design-text-token="body-sm">Cam kết không chứa chì, thủy ngân hay Cr6+ trong toàn bộ vật liệu và hóa chất mạ.</p>
              </div>
              <div class="p-4 bg-white border border-steel-border rounded-sm shadow-sm">
                <span class="material-symbols-outlined text-title-md text-light-primary mb-2 block" aria-hidden="true">science</span>
                <h3 class="font-headline font-bold text-headline-sm text-graphite" data-design-text-token="headline-sm">Tư vấn chọn vật liệu</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-1" data-design-text-token="body-sm">Đội ngũ kỹ sư tối ưu phương án thay thế hợp kim giúp giảm 15–25% chi phí phôi.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
</main>` as const;
