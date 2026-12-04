export const contactMainHtml = `<main id="top" class="min-h-[1024px]">

    <!-- 1. CONTACT FORM, DIRECT CONTACT INFO & BRANCH SUMMARY (WARM IVORY) -->
    <section id="form-lien-he" class="relative bg-warm-ivory text-graphite blueprint-grid-light border-b border-steel-border py-12 lg:py-16">
      <div class="max-w-[1360px] mx-auto px-5 md:px-page-margin">

        <!-- Page Heading -->
        <div class="flex flex-col gap-3 pb-8 lg:pb-10 border-b border-steel-border mb-8 lg:mb-10">
          <div class="flex items-center gap-2.5">
            <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
            <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider" data-design-text-token="label-sm">LIÊN HỆ HƯNG VIỆT // HỖ TRỢ KỸ THUẬT &amp; BÁO GIÁ</span>
          </div>
          <h1 class="font-display font-extrabold text-display-lg-mobile md:text-display-lg text-graphite uppercase tracking-tight text-balance" data-design-text-token="display-lg">
            LIÊN HỆ &amp; <span class="text-light-primary">HỆ THỐNG CHI NHÁNH.</span>
          </h1>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">

          <!-- Left 7 Columns: Contact Form -->
          <div class="lg:col-span-7 bg-white border border-steel-border rounded-sm p-6 sm:p-8 shadow-sm">
            <div class="flex flex-col gap-1.5 pb-5 border-b border-steel-border mb-6">
              <span class="font-mono text-label-sm text-light-primary uppercase" data-design-text-token="label-sm">BIỂU MẪU LIÊN HỆ TRỰC TUYẾN</span>
              <h2 class="font-display font-extrabold text-headline-lg-mobile md:text-headline-lg text-graphite" data-design-text-token="headline-lg">
                Gửi yêu cầu tư vấn hoặc báo giá
              </h2>
            </div>

            <form id="contact-form" novalidate class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div>
                <label for="full-name" class="block font-mono text-label-sm text-graphite mb-1.5" data-design-text-token="label-sm">HỌ VÀ TÊN *</label>
                <input id="full-name" type="text" required placeholder="Nguyễn Văn Minh" class="w-full bg-warm-ivory/60 border border-steel-border rounded-sm px-3.5 py-2.5 font-body text-body-md text-graphite placeholder:text-steel-gray focus:border-industrial-orange focus:bg-white focus:ring-0">
              </div>

              <div>
                <label for="company-name" class="block font-mono text-label-sm text-graphite mb-1.5" data-design-text-token="label-sm">DOANH NGHIỆP / NHÀ MÁY *</label>
                <input id="company-name" type="text" required placeholder="Công ty TNHH Công nghiệp..." class="w-full bg-warm-ivory/60 border border-steel-border rounded-sm px-3.5 py-2.5 font-body text-body-md text-graphite placeholder:text-steel-gray focus:border-industrial-orange focus:bg-white focus:ring-0">
              </div>

              <div>
                <label for="work-email" class="block font-mono text-label-sm text-graphite mb-1.5" data-design-text-token="label-sm">EMAIL *</label>
                <input id="work-email" type="email" required placeholder="contact@company.com" class="w-full bg-warm-ivory/60 border border-steel-border rounded-sm px-3.5 py-2.5 font-body text-body-md text-graphite placeholder:text-steel-gray focus:border-industrial-orange focus:bg-white focus:ring-0">
              </div>

              <div>
                <label for="phone-number" class="block font-mono text-label-sm text-graphite mb-1.5" data-design-text-token="label-sm">ĐIỆN THOẠI / ZALO *</label>
                <input id="phone-number" type="tel" required placeholder="0912 345 678" class="w-full bg-warm-ivory/60 border border-steel-border rounded-sm px-3.5 py-2.5 font-body text-body-md text-graphite placeholder:text-steel-gray focus:border-industrial-orange focus:bg-white focus:ring-0">
              </div>

              <div class="sm:col-span-2">
                <label id="branch-select-label" class="block font-mono text-label-sm text-graphite mb-1.5" data-design-text-token="label-sm">CHI NHÁNH TIẾP NHẬN</label>
                <input type="hidden" id="branch-select" name="branch" value="Hà Nội">
                <div id="branch-dropdown" class="relative">
                  <button type="button" id="branch-dropdown-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="branch-select-label" class="w-full bg-warm-ivory/60 hover:bg-white border border-steel-border hover:border-industrial-orange focus:border-industrial-orange rounded-sm px-3.5 py-2.5 flex items-center justify-between gap-3 text-left font-body text-body-md text-graphite transition-all duration-200 focus:outline-none">
                    <span id="branch-dropdown-text" class="truncate">Trụ sở &amp; Nhà máy — KCN Quang Minh, Xã Quang Minh, TP. Hà Nội</span>
                    <span id="branch-dropdown-arrow" class="material-symbols-outlined text-title-md text-light-primary transition-transform duration-200 shrink-0" aria-hidden="true">expand_more</span>
                  </button>
                  <ul id="branch-dropdown-menu" role="listbox" tabindex="-1" class="hidden opacity-0 -translate-y-1.5 scale-[0.99] origin-top transition-all duration-200 ease-out absolute left-0 right-0 top-full mt-1.5 z-30 bg-white border border-steel-border rounded-sm shadow-xl overflow-hidden divide-y divide-steel-border/60">
                    <li role="option" aria-selected="true" data-value="Hà Nội" data-label="Trụ sở &amp; Nhà máy — KCN Quang Minh, Xã Quang Minh, TP. Hà Nội" class="branch-opt cursor-pointer px-3.5 py-2.5 flex items-center justify-between gap-2 bg-warm-ivory text-graphite font-medium text-body-sm hover:bg-warm-ivory transition-colors">
                      <span>Trụ sở &amp; Nhà máy — KCN Quang Minh, Xã Quang Minh, TP. Hà Nội</span>
                      <span class="material-symbols-outlined text-title-md text-light-primary branch-check" aria-hidden="true">check</span>
                    </li>
                    <li role="option" aria-selected="false" data-value="Bắc Ninh" data-label="Xưởng CNC — KCN VSIP, Phường Từ Sơn, Tỉnh Bắc Ninh" class="branch-opt cursor-pointer px-3.5 py-2.5 flex items-center justify-between gap-2 text-graphite text-body-sm hover:bg-warm-ivory transition-colors">
                      <span>Xưởng CNC — KCN VSIP, Phường Từ Sơn, Tỉnh Bắc Ninh</span>
                      <span class="material-symbols-outlined text-title-md text-light-primary branch-check hidden" aria-hidden="true">check</span>
                    </li>
                    <li role="option" aria-selected="false" data-value="Đà Nẵng" data-label="Văn phòng — KCN Hòa Khánh, Phường Liên Chiểu, TP. Đà Nẵng" class="branch-opt cursor-pointer px-3.5 py-2.5 flex items-center justify-between gap-2 text-graphite text-body-sm hover:bg-warm-ivory transition-colors">
                      <span>Văn phòng — KCN Hòa Khánh, Phường Liên Chiểu, TP. Đà Nẵng</span>
                      <span class="material-symbols-outlined text-title-md text-light-primary branch-check hidden" aria-hidden="true">check</span>
                    </li>
                    <li role="option" aria-selected="false" data-value="TP. Hồ Chí Minh" data-label="Chi nhánh Miền Nam — KCN VSIP II, Phường Bình Dương, TP. Hồ Chí Minh" class="branch-opt cursor-pointer px-3.5 py-2.5 flex items-center justify-between gap-2 text-graphite text-body-sm hover:bg-warm-ivory transition-colors">
                      <span>Chi nhánh Miền Nam — KCN VSIP II, Phường Bình Dương, TP. Hồ Chí Minh</span>
                      <span class="material-symbols-outlined text-title-md text-light-primary branch-check hidden" aria-hidden="true">check</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div class="sm:col-span-2">
                <label for="message-notes" class="block font-mono text-label-sm text-graphite mb-1.5" data-design-text-token="label-sm">NỘI DUNG LIÊN HỆ *</label>
                <textarea id="message-notes" rows="4" placeholder="Mô tả nhu cầu gia công, vật liệu, số lượng hoặc lịch hẹn làm việc..." class="w-full bg-warm-ivory/60 border border-steel-border rounded-sm px-3.5 py-2.5 font-body text-body-md text-graphite placeholder:text-steel-gray focus:border-industrial-orange focus:bg-white focus:ring-0"></textarea>
              </div>

              <div class="sm:col-span-2 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md relative z-10">
                <button id="contact-submit-btn" type="submit" data-gear-color="#A43700" class="btn-gear-solid inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors duration-state-change">
                  <span id="contact-submit-label" data-design-text-token="label-lg">GỬI THÔNG TIN LIÊN HỆ</span>
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
                </button>
                <span class="font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">PHẢN HỒI TRONG 24 GIỜ LÀM VIỆC</span>
              </div>

              <div id="contact-confirmation" class="hidden sm:col-span-2 bg-graphite text-warm-ivory border border-industrial-orange rounded-sm p-4 flex items-start gap-3 transition-all duration-300" role="status">
                <span class="material-symbols-outlined text-headline-sm text-dark-primary shrink-0" aria-hidden="true">check_circle</span>
                <div class="flex flex-col gap-1">
                  <span class="font-headline font-bold text-headline-sm text-warm-ivory">Đã gửi thông tin thành công!</span>
                  <p id="contact-confirm-desc" class="font-body text-body-sm text-dark-on-surface-variant">Bộ phận phụ trách chi nhánh đã tiếp nhận yêu cầu và sẽ liên hệ lại với bạn trong thời gian sớm nhất.</p>
                </div>
              </div>
            </form>
          </div>

          <!-- Right 5 Columns: Direct Contact Info + Branch Directory Summary -->
          <div class="lg:col-span-5 flex flex-col gap-gutter-lg">

            <!-- Direct Contact Info -->
            <div class="bg-graphite text-warm-ivory border border-steel-border-dark rounded-sm p-6 flex flex-col gap-4">
              <div class="flex items-center justify-between gap-2 pb-3 border-b border-steel-border-dark">
                <span class="font-mono text-label-sm text-dark-primary uppercase" data-design-text-token="label-sm">THÔNG TIN LIÊN HỆ</span>
                <span class="font-mono text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">T2 – T7 • 08:00 – 17:30</span>
              </div>

              <div class="flex items-center gap-3.5">
                <span class="w-10 h-10 rounded-sm bg-graphite-elevated border border-steel-border-dark flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">call</span>
                </span>
                <div class="flex flex-col">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant uppercase">Hotline tổng đài</span>
                  <a href="tel:+84243880xxxx" class="font-display font-extrabold text-headline-lg text-warm-ivory hover:text-dark-primary transition-colors tabular-nums">(+84) 24 3880 xxxx</a>
                </div>
              </div>

              <div class="flex items-center gap-3.5">
                <span class="w-10 h-10 rounded-sm bg-graphite-elevated border border-steel-border-dark flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">mail</span>
                </span>
                <div class="flex flex-col">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant uppercase">Email tiếp nhận</span>
                  <a href="mailto:lienhe@nklamweb.com" class="font-headline font-bold text-headline-sm text-warm-ivory hover:text-dark-primary transition-colors">lienhe@nklamweb.com</a>
                </div>
              </div>
            </div>

            <!-- Branch Info Cards -->
            <div class="bg-white border border-steel-border rounded-sm p-6 flex flex-col gap-4 shadow-sm">
              <div class="flex items-center justify-between gap-2 pb-3 border-b border-steel-border">
                <span class="font-mono text-label-sm text-light-primary uppercase" data-design-text-token="label-sm">THÔNG TIN CÁC CHI NHÁNH</span>
                <span class="font-mono text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token="label-sm">4 ĐỊA ĐIỂM</span>
              </div>

              <div class="divide-y divide-steel-border">
                <div class="py-3 first:pt-0">
                  <div class="font-headline font-bold text-headline-sm text-graphite">1. Trụ sở &amp; Nhà máy Hà Nội</div>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-0.5">Lô CN-08, KCN Quang Minh, Xã Quang Minh, TP. Hà Nội</p>
                  <p class="font-body text-body-sm text-steel-gray mt-0.5">Địa chỉ cũ: Lô CN-08, KCN Quang Minh, Huyện Mê Linh, Hà Nội</p>
                  <a href="tel:+84243880xxxx" class="inline-block font-mono text-label-sm text-light-primary hover:text-industrial-orange-hover mt-1 tabular-nums">Hotline: (+84) 24 3880 xxxx</a>
                </div>
                <div class="py-3">
                  <div class="font-headline font-bold text-headline-sm text-graphite">2. Xưởng CNC Bắc Ninh</div>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-0.5">Đường TS11, KCN VSIP, Phường Từ Sơn, Tỉnh Bắc Ninh</p>
                  <p class="font-body text-body-sm text-steel-gray mt-0.5">Địa chỉ cũ: Đường TS11, KCN VSIP, TP. Từ Sơn, Tỉnh Bắc Ninh</p>
                  <a href="tel:+84222376xxxx" class="inline-block font-mono text-label-sm text-light-primary hover:text-industrial-orange-hover mt-1 tabular-nums">Hotline: (+84) 22 2376 xxxx</a>
                </div>
                <div class="py-3">
                  <div class="font-headline font-bold text-headline-sm text-graphite">3. Văn phòng Đà Nẵng</div>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-0.5">Đường số 4, KCN Hòa Khánh, Phường Liên Chiểu, TP. Đà Nẵng</p>
                  <p class="font-body text-body-sm text-steel-gray mt-0.5">Địa chỉ cũ: Đường số 4, KCN Hòa Khánh, Quận Liên Chiểu, Đà Nẵng</p>
                  <a href="tel:+84236373xxxx" class="inline-block font-mono text-label-sm text-light-primary hover:text-industrial-orange-hover mt-1 tabular-nums">Hotline: (+84) 23 6373 xxxx</a>
                </div>
                <div class="py-3 last:pb-0">
                  <div class="font-headline font-bold text-headline-sm text-graphite">4. Chi nhánh Miền Nam (TP. Hồ Chí Minh)</div>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-0.5">Lô E2, KCN VSIP II, Phường Bình Dương, TP. Hồ Chí Minh</p>
                  <p class="font-body text-body-sm text-steel-gray mt-0.5">Địa chỉ cũ: Lô E2, KCN VSIP II, TP. Thủ Dầu Một, Tỉnh Bình Dương</p>
                  <a href="tel:+84274380xxxx" class="inline-block font-mono text-label-sm text-light-primary hover:text-industrial-orange-hover mt-1 tabular-nums">Hotline: (+84) 27 4380 xxxx</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- 2. INTERACTIVE 2D VIETNAM MAP + LOCATION LIST (DARK GRAPHITE) -->
    <section id="ban-do-viet-nam" class="relative bg-graphite text-warm-ivory blueprint-grid-dark py-12 lg:py-16 border-b border-steel-border-dark">
      <div class="max-w-[1360px] mx-auto px-5 md:px-page-margin">

        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">MẠNG LƯỚI NHÀ MÁY &amp; CHI NHÁNH TOÀN QUỐC</span>
            </div>
            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-warm-ivory text-balance" data-design-text-token="display-md">
              Bản đồ hệ thống Hưng Việt tại Việt Nam.
            </h2>
          </div>

          <button id="map-reset-btn" type="button" class="inline-flex items-center gap-2 px-4 py-2 bg-graphite-elevated border border-steel-border-dark hover:border-industrial-orange rounded-sm font-mono text-label-sm text-warm-ivory transition-colors duration-state-change self-start sm:self-auto">
            <span class="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">zoom_out_map</span>
            <span>TOÀN BẢN ĐỒ VIỆT NAM</span>
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">

          <!-- Left 7 Columns: 2D Google Maps-Style Cartographic Map of Vietnam -->
          <div class="lg:col-span-7 bg-graphite-elevated border border-steel-border-dark rounded-sm p-4 sm:p-5 flex flex-col">
            <div class="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-steel-border-dark">
              <span class="font-mono text-label-sm text-dark-on-surface-variant uppercase" data-design-text-token="label-sm">HỆ THỐNG CHI NHÁNH HƯNG VIỆT</span>
              <span id="map-zoom-status" class="font-mono text-label-sm text-dark-primary tabular-nums" data-design-text-token="label-sm">TOÀN QUỐC (1.0x)</span>
            </div>

            <div class="relative w-full overflow-hidden bg-graphite border border-steel-border-dark rounded-sm">
              <!-- Camera wrapper that smoothly zooms & pans -->
              <div id="vn-map-camera" class="relative w-full">
                <img src="/assets/imgs/contact_01_hungviet_contact_vietnam_factory_map.webp" alt="Bản đồ 2D Việt Nam phong cách Google Maps hiển thị nổi bật lãnh thổ Việt Nam, quần đảo Hoàng Sa, quần đảo Trường Sa, đảo Phú Quốc và các quốc gia lân cận" class="w-full h-auto block select-none">

                <!-- Pin 1: Ha Noi (46.5%, 22.5%) -->
                <button type="button" data-loc="hanoi" aria-label="Xem vị trí Nhà máy Hưng Việt Hà Nội" style="left: 46.5%; top: 22.5%;" class="vn-pin absolute -translate-x-1/2 -translate-y-1/2 group focus-visible:outline-none">
                  <span class="absolute inset-0 -m-2 rounded-full border border-industrial-orange anim-pulse-ring" aria-hidden="true"></span>
                  <span class="relative flex items-center justify-center w-4 h-4 rounded-full bg-industrial-orange border-2 border-graphite shadow-md"></span>
                  <span class="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-graphite/95 border border-industrial-orange rounded-sm font-mono text-label-sm text-warm-ivory whitespace-nowrap shadow-md">HÀ NỘI (HQ)</span>
                </button>

                <!-- Pin 2: Bac Ninh (51.0%, 23.2%) -->
                <button type="button" data-loc="bacninh" aria-label="Xem vị trí Chi nhánh Hưng Việt Bắc Ninh" style="left: 51.0%; top: 23.2%;" class="vn-pin absolute -translate-x-1/2 -translate-y-1/2 group focus-visible:outline-none">
                  <span class="relative flex items-center justify-center w-3.5 h-3.5 rounded-full bg-industrial-orange border-2 border-graphite shadow-md"></span>
                  <span class="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-graphite/95 border border-steel-border-dark rounded-sm font-mono text-label-sm text-warm-ivory whitespace-nowrap shadow-md">BẮC NINH</span>
                </button>

                <!-- Pin 3: Da Nang (61.5%, 50.0%) -->
                <button type="button" data-loc="danang" aria-label="Xem vị trí Chi nhánh Hưng Việt Đà Nẵng" style="left: 61.5%; top: 50.0%;" class="vn-pin absolute -translate-x-1/2 -translate-y-1/2 group focus-visible:outline-none">
                  <span class="relative flex items-center justify-center w-3.5 h-3.5 rounded-full bg-industrial-orange border-2 border-graphite shadow-md"></span>
                  <span class="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-graphite/95 border border-steel-border-dark rounded-sm font-mono text-label-sm text-warm-ivory whitespace-nowrap shadow-md">ĐÀ NẴNG</span>
                </button>

                <!-- Pin 4: Binh Duong / TP.HCM (53.5%, 77.5%) -->
                <button type="button" data-loc="binhduong" aria-label="Xem vị trí Chi nhánh Hưng Việt TP. Hồ Chí Minh" style="left: 53.5%; top: 77.5%;" class="vn-pin absolute -translate-x-1/2 -translate-y-1/2 group focus-visible:outline-none">
                  <span class="absolute inset-0 -m-2 rounded-full border border-industrial-orange anim-pulse-ring" aria-hidden="true"></span>
                  <span class="relative flex items-center justify-center w-4 h-4 rounded-full bg-industrial-orange border-2 border-graphite shadow-md"></span>
                  <span class="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-graphite/95 border border-industrial-orange rounded-sm font-mono text-label-sm text-warm-ivory whitespace-nowrap shadow-md">TP. HỒ CHÍ MINH</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Right 5 Columns: Interactive Location List (Click to Zoom Map) -->
          <div class="lg:col-span-5 flex flex-col justify-between gap-gutter-md">
            <div class="flex flex-col gap-3">
              <div class="font-mono text-label-sm text-dark-on-surface-variant uppercase pb-1" data-design-text-token="label-sm">
                CHỌN ĐỊA ĐIỂM ĐỂ ZOOM BẢN ĐỒ
              </div>

              <button type="button" data-loc="hanoi" data-x="46.5" data-y="22.5" data-zoom="2.2" data-label="HÀ NỘI (2.2x)" class="loc-item text-left bg-graphite-elevated border border-steel-border-dark hover:border-industrial-orange rounded-sm p-5 transition-colors duration-state-change">
                <div class="flex items-center justify-between gap-3">
                  <span class="font-mono text-label-sm text-dark-primary uppercase">01 // TRỤ SỞ &amp; NHÀ MÁY CHÍNH</span>
                  <span class="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">my_location</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mt-1">Nhà máy Hưng Việt — Hà Nội</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant mt-1">Lô CN-08, KCN Quang Minh, Xã Quang Minh, TP. Hà Nội</p>
                <p class="font-body text-body-sm text-steel-gray mt-0.5">Địa chỉ cũ: Lô CN-08, KCN Quang Minh, Huyện Mê Linh, Hà Nội</p>
                <div class="font-mono text-label-sm text-warm-ivory mt-2 tabular-nums">Hotline: (+84) 24 3880 xxxx</div>
              </button>

              <button type="button" data-loc="bacninh" data-x="51.0" data-y="23.2" data-zoom="2.4" data-label="BẮC NINH (2.4x)" class="loc-item text-left bg-graphite-elevated border border-steel-border-dark hover:border-industrial-orange rounded-sm p-5 transition-colors duration-state-change">
                <div class="flex items-center justify-between gap-3">
                  <span class="font-mono text-label-sm text-dark-primary uppercase">02 // XƯỞNG CNC &amp; ĐỒ GÁ</span>
                  <span class="material-symbols-outlined text-title-md text-dark-on-surface-variant" aria-hidden="true">my_location</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mt-1">Chi nhánh Hưng Việt — Bắc Ninh</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant mt-1">Đường TS11, KCN VSIP, Phường Từ Sơn, Tỉnh Bắc Ninh</p>
                <p class="font-body text-body-sm text-steel-gray mt-0.5">Địa chỉ cũ: Đường TS11, KCN VSIP, TP. Từ Sơn, Tỉnh Bắc Ninh</p>
                <div class="font-mono text-label-sm text-warm-ivory mt-2 tabular-nums">Hotline: (+84) 22 2376 xxxx</div>
              </button>

              <button type="button" data-loc="danang" data-x="61.5" data-y="50.0" data-zoom="2.2" data-label="ĐÀ NẴNG (2.2x)" class="loc-item text-left bg-graphite-elevated border border-steel-border-dark hover:border-industrial-orange rounded-sm p-5 transition-colors duration-state-change">
                <div class="flex items-center justify-between gap-3">
                  <span class="font-mono text-label-sm text-dark-primary uppercase">03 // VĂN PHÒNG MIỀN TRUNG</span>
                  <span class="material-symbols-outlined text-title-md text-dark-on-surface-variant" aria-hidden="true">my_location</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mt-1">Chi nhánh Hưng Việt — Đà Nẵng</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant mt-1">Đường số 4, KCN Hòa Khánh, Phường Liên Chiểu, TP. Đà Nẵng</p>
                <p class="font-body text-body-sm text-steel-gray mt-0.5">Địa chỉ cũ: Đường số 4, KCN Hòa Khánh, Quận Liên Chiểu, Đà Nẵng</p>
                <div class="font-mono text-label-sm text-warm-ivory mt-2 tabular-nums">Hotline: (+84) 23 6373 xxxx</div>
              </button>

              <button type="button" data-loc="binhduong" data-x="53.5" data-y="77.5" data-zoom="2.2" data-label="TP. HỒ CHÍ MINH (2.2x)" class="loc-item text-left bg-graphite-elevated border border-steel-border-dark hover:border-industrial-orange rounded-sm p-5 transition-colors duration-state-change">
                <div class="flex items-center justify-between gap-3">
                  <span class="font-mono text-label-sm text-dark-primary uppercase">04 // CHI NHÁNH &amp; KHO MIỀN NAM</span>
                  <span class="material-symbols-outlined text-title-md text-dark-on-surface-variant" aria-hidden="true">my_location</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory mt-1">Chi nhánh Hưng Việt — TP. Hồ Chí Minh</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant mt-1">Lô E2, KCN VSIP II, Phường Bình Dương, TP. Hồ Chí Minh</p>
                <p class="font-body text-body-sm text-steel-gray mt-0.5">Địa chỉ cũ: Lô E2, KCN VSIP II, TP. Thủ Dầu Một, Tỉnh Bình Dương</p>
                <div class="font-mono text-label-sm text-warm-ivory mt-2 tabular-nums">Hotline: (+84) 27 4380 xxxx</div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>

  </main>` as const;
