export const indexMainHtml = `<main id="top">

    <!-- 1. HERO – GIANT INDUSTRIAL ROBOT ARM IN MODERN FACTORY -->
    <section class="relative bg-graphite overflow-hidden border-b border-steel-border-dark min-h-[640px] lg:min-h-[700px] flex items-center">
      <!-- Full-bleed Giant Robot Arm Photo + Atmospheric Dark Gradient -->
      <div class="absolute inset-0 z-0">
        <img src="/assets/imgs/hero_industrial_robotic_arm.webp" alt="Cánh tay robot công nghiệp màu cam cỡ lớn tại nhà máy tự động hóa Hưng Việt" class="w-full h-full object-cover object-right opacity-45 lg:opacity-30">
        <div class="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/95 to-graphite/40"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/50"></div>
        <div class="absolute inset-0 industrial-grid opacity-70"></div>
      </div>

      <!-- Right-Side 3D Animated Dual-Robot Welding Cell (Desktop / Laptop) -->
      <div class="hidden lg:flex items-center justify-end absolute inset-y-0 right-0 w-[49%] pr-5 xl:pr-10 pb-10 z-[5] pointer-events-none hero-weld-stage" aria-hidden="true">
        <div class="relative w-full max-w-[680px]">
          <svg id="hv-hero-fallback" viewBox="0 0 640 500" class="w-full h-auto overflow-visible" fill="none">
            <defs>
              <linearGradient id="steel-dark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#454B48"></stop>
                <stop offset="45%" stop-color="#222725"></stop>
                <stop offset="100%" stop-color="#101312"></stop>
              </linearGradient>
              <linearGradient id="steel-light" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#D7DAD2"></stop>
                <stop offset="50%" stop-color="#87918A"></stop>
                <stop offset="100%" stop-color="#3C423F"></stop>
              </linearGradient>
              <linearGradient id="robot-orange" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FF9162"></stop>
                <stop offset="48%" stop-color="#F26A38"></stop>
                <stop offset="100%" stop-color="#9A320E"></stop>
              </linearGradient>
              <linearGradient id="robot-orange-side" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#C84B1F"></stop>
                <stop offset="100%" stop-color="#5E1D07"></stop>
              </linearGradient>
              <linearGradient id="table-top" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stop-color="#2E3432"></stop>
                <stop offset="50%" stop-color="#3E4643"></stop>
                <stop offset="100%" stop-color="#1C211F"></stop>
              </linearGradient>
              <radialGradient id="weld-plasma" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1"></stop>
                <stop offset="28%" stop-color="#FFE082" stop-opacity="0.95"></stop>
                <stop offset="62%" stop-color="#F26A38" stop-opacity="0.65"></stop>
                <stop offset="100%" stop-color="#F26A38" stop-opacity="0"></stop>
              </radialGradient>
              <radialGradient id="floor-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#F26A38" stop-opacity="0.18"></stop>
                <stop offset="100%" stop-color="#171C1A" stop-opacity="0"></stop>
              </radialGradient>
            </defs>

            <ellipse cx="320" cy="445" rx="275" ry="42" fill="url(#floor-glow)"></ellipse>
            <path d="M55 445 L130 402 L510 402 L585 445 L510 486 L130 486 Z" fill="#131716" stroke="#2D3330" stroke-width="1.2"></path>
            <path d="M130 402 L510 402 M100 422 L540 422 M70 445 L570 445 M100 468 L540 468" stroke="#2D3330" stroke-width="0.6" stroke-opacity="0.7"></path>

            <g class="anim-hud-ring" transform="translate(320, 290)">
              <circle cx="0" cy="0" r="142" stroke="#F26A38" stroke-width="0.9" stroke-dasharray="6 6" stroke-opacity="0.35"></circle>
              <circle cx="0" cy="0" r="168" stroke="#87918A" stroke-width="0.7" stroke-dasharray="2 8" stroke-opacity="0.28"></circle>
            </g>

            <g id="center-workpiece">
              <polygon points="210,418 430,418 456,436 184,436" fill="url(#table-top)" stroke="#535C58" stroke-width="1"></polygon>
              <polygon points="184,436 456,436 456,450 184,450" fill="url(#steel-dark)" stroke="#39403D" stroke-width="1"></polygon>
              <line x1="205" y1="425" x2="435" y2="425" stroke="#121514" stroke-width="2.5"></line>
              <line x1="196" y1="431" x2="444" y2="431" stroke="#121514" stroke-width="2.5"></line>

              <ellipse cx="320" cy="412" rx="76" ry="14" fill="#1B201E" stroke="#535C58" stroke-width="1.2"></ellipse>
              <rect x="244" y="396" width="152" height="16" fill="url(#steel-dark)" stroke="#454B48" stroke-width="1"></rect>
              <ellipse cx="320" cy="396" rx="76" ry="14" fill="url(#table-top)" stroke="#87918A" stroke-width="1.2"></ellipse>

              <rect x="246" y="378" width="18" height="22" rx="2" fill="url(#steel-light)" stroke="#222725" stroke-width="1"></rect>
              <rect x="376" y="378" width="18" height="22" rx="2" fill="url(#steel-light)" stroke="#222725" stroke-width="1"></rect>

              <rect x="262" y="336" width="116" height="58" rx="4" fill="url(#steel-dark)" stroke="#6B736E" stroke-width="1.3"></rect>
              <polygon points="262,336 276,322 364,322 378,336" fill="#3B423F" stroke="#87918A" stroke-width="1"></polygon>
              <g stroke="#565E5A" stroke-width="2">
                <line x1="286" y1="344" x2="286" y2="386"></line>
                <line x1="296" y1="344" x2="296" y2="386"></line>
                <line x1="306" y1="344" x2="306" y2="386"></line>
                <line x1="334" y1="344" x2="334" y2="386"></line>
                <line x1="344" y1="344" x2="344" y2="386"></line>
                <line x1="354" y1="344" x2="354" y2="386"></line>
              </g>

              <circle cx="320" cy="355" r="24" fill="#171C1A" stroke="url(#steel-light)" stroke-width="3"></circle>
              <circle cx="320" cy="355" r="15" fill="url(#steel-dark)" stroke="#F26A38" stroke-width="1.2"></circle>
              <circle cx="320" cy="355" r="6" fill="url(#steel-light)"></circle>

              <rect x="282" y="306" width="76" height="18" rx="2" fill="url(#steel-light)" stroke="#222725" stroke-width="1"></rect>
              <rect x="298" y="286" width="44" height="20" rx="2" fill="url(#steel-dark)" stroke="#87918A" stroke-width="1"></rect>
              <ellipse cx="320" cy="286" rx="22" ry="6" fill="#535C58" stroke="#D7DAD2" stroke-width="1"></ellipse>

              <polygon points="262,344 278,344 278,376 254,376" fill="url(#steel-light)" stroke="#222725" stroke-width="1"></polygon>
              <polygon points="378,344 362,344 362,376 386,376" fill="url(#steel-light)" stroke="#222725" stroke-width="1"></polygon>

              <line x1="274" y1="344" x2="282" y2="350" stroke="#FF9E64" stroke-width="3.5" stroke-linecap="round" class="anim-heat-l"></line>
              <line x1="366" y1="344" x2="358" y2="350" stroke="#FF9E64" stroke-width="3.5" stroke-linecap="round" class="anim-heat-r"></line>
            </g>

            <g id="robot-left">
              <polygon points="74,452 170,452 182,466 62,466" fill="url(#steel-dark)" stroke="#535C58" stroke-width="1.2"></polygon>
              <rect x="86" y="420" width="72" height="32" rx="2" fill="url(#steel-dark)" stroke="#6B736E" stroke-width="1.2"></rect>
              <rect x="94" y="388" width="56" height="32" rx="3" fill="url(#robot-orange-side)" stroke="#3B1508" stroke-width="1"></rect>
              <ellipse cx="122" cy="388" rx="32" ry="8" fill="#2B312E" stroke="#87918A" stroke-width="1"></ellipse>
              <rect x="96" y="346" width="52" height="42" rx="4" fill="url(#robot-orange)" stroke="#5E1D07" stroke-width="1.2"></rect>

              <g class="anim-arm-l-shoulder">
                <path d="M104,352 L144,186 L180,194 L142,356 Z" fill="url(#robot-orange)" stroke="#5E1D07" stroke-width="1.3"></path>
                <path d="M118,332 L149,208 L163,212 L132,336 Z" fill="#1B201E" stroke="#3B1508" stroke-width="1"></path>
                <line x1="148" y1="336" x2="174" y2="232" stroke="url(#steel-light)" stroke-width="6" stroke-linecap="round"></line>
                <line x1="148" y1="336" x2="174" y2="232" stroke="#222725" stroke-width="2" stroke-linecap="round" stroke-dasharray="18 4"></line>
                <circle cx="122" cy="350" r="22" fill="url(#steel-dark)" stroke="#87918A" stroke-width="2"></circle>
                <circle cx="122" cy="350" r="10" fill="url(#robot-orange)"></circle>

                <g class="anim-arm-l-elbow">
                  <path d="M150,178 L266,246 L252,270 L142,204 Z" fill="url(#robot-orange)" stroke="#5E1D07" stroke-width="1.3"></path>
                  <path d="M168,170 Q218,185 256,242" fill="none" stroke="#171C1A" stroke-width="6" stroke-linecap="round"></path>
                  <path d="M168,170 Q218,185 256,242" fill="none" stroke="#F26A38" stroke-width="1.5" stroke-dasharray="6 6"></path>
                  <circle cx="162" cy="190" r="20" fill="url(#steel-dark)" stroke="#D7DAD2" stroke-width="1.8"></circle>
                  <circle cx="162" cy="190" r="9" fill="#F26A38"></circle>

                  <g class="anim-arm-l-wrist">
                    <path d="M250,254 L268,250 L276,304 L260,308 Z" fill="url(#steel-dark)" stroke="#87918A" stroke-width="1.2"></path>
                    <polygon points="262,306 274,303 280,336 274,338" fill="url(#steel-light)" stroke="#222725" stroke-width="1"></polygon>
                    <polygon points="274,336 280,335 279,344 277,344" fill="#FF9162"></polygon>
                    <circle cx="258" cy="258" r="11" fill="url(#steel-dark)" stroke="#D7DAD2" stroke-width="1.5"></circle>
                    <circle cx="258" cy="258" r="4.5" fill="#F26A38"></circle>
                  </g>
                </g>
              </g>
            </g>

            <g id="robot-right">
              <polygon points="480,442 560,442 570,456 470,456" fill="url(#steel-dark)" stroke="#535C58" stroke-width="1.2"></polygon>
              <rect x="492" y="408" width="52" height="34" rx="2" fill="url(#steel-dark)" stroke="#6B736E" stroke-width="1.1"></rect>
              <rect x="498" y="366" width="40" height="42" rx="3" fill="url(#steel-light)" stroke="#222725" stroke-width="1.1"></rect>
              <rect x="502" y="374" width="32" height="10" fill="#F26A38"></rect>

              <g class="anim-arm-r-shoulder">
                <path d="M506,364 L476,246 L496,244 L530,360 Z" fill="url(#steel-light)" stroke="#222725" stroke-width="1.2"></path>
                <line x1="516" y1="348" x2="488" y2="262" stroke="#F26A38" stroke-width="3" stroke-linecap="round"></line>
                <circle cx="518" cy="362" r="15" fill="url(#steel-dark)" stroke="#D7DAD2" stroke-width="1.6"></circle>
                <circle cx="518" cy="362" r="6" fill="#F26A38"></circle>

                <g class="anim-arm-r-elbow">
                  <path d="M482,238 L400,284 L408,302 L492,256 Z" fill="url(#robot-orange)" stroke="#5E1D07" stroke-width="1.2"></path>
                  <path d="M478,232 Q442,232 406,282" fill="none" stroke="#171C1A" stroke-width="4" stroke-linecap="round"></path>
                  <circle cx="486" cy="248" r="13" fill="url(#steel-dark)" stroke="#D7DAD2" stroke-width="1.5"></circle>
                  <circle cx="486" cy="248" r="5" fill="#F26A38"></circle>

                  <g class="anim-arm-r-wrist">
                    <polygon points="400,288 410,296 382,328 374,320" fill="url(#steel-dark)" stroke="#87918A" stroke-width="1"></polygon>
                    <polygon points="375,320 381,326 364,344 361,341" fill="url(#steel-light)" stroke="#222725" stroke-width="0.9"></polygon>
                    <circle cx="404" cy="294" r="8.5" fill="url(#steel-dark)" stroke="#D7DAD2" stroke-width="1.3"></circle>
                    <circle cx="404" cy="294" r="3.5" fill="#F26A38"></circle>
                  </g>
                </g>
              </g>
            </g>

            <g id="weld-fx-left">
              <circle cx="278" cy="344" r="28" fill="url(#weld-plasma)" class="anim-arc-l"></circle>
              <circle cx="278" cy="344" r="7" fill="#FFFFFF" class="anim-arc-l"></circle>
              <g class="spark-l1"><line x1="278" y1="344" x2="274" y2="334" stroke="#FFE082" stroke-width="2" stroke-linecap="round"></line><circle cx="274" cy="334" r="1.8" fill="#FFFFFF"></circle></g>
              <g class="spark-l2"><line x1="278" y1="344" x2="282" y2="332" stroke="#F26A38" stroke-width="2" stroke-linecap="round"></line><circle cx="282" cy="332" r="1.6" fill="#FFE082"></circle></g>
              <g class="spark-l3"><line x1="278" y1="344" x2="270" y2="336" stroke="#FFAB40" stroke-width="1.8" stroke-linecap="round"></line><circle cx="270" cy="336" r="1.5" fill="#FFFFFF"></circle></g>
              <g class="spark-l4"><line x1="278" y1="344" x2="280" y2="330" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"></line></g>
              <g class="spark-l5"><line x1="278" y1="344" x2="269" y2="339" stroke="#F26A38" stroke-width="1.8" stroke-linecap="round"></line></g>
            </g>

            <g id="weld-fx-right">
              <circle cx="362" cy="344" r="26" fill="url(#weld-plasma)" class="anim-arc-r"></circle>
              <circle cx="362" cy="344" r="6.5" fill="#FFFFFF" class="anim-arc-r"></circle>
              <g class="spark-r1"><line x1="362" y1="344" x2="366" y2="334" stroke="#FFE082" stroke-width="2" stroke-linecap="round"></line><circle cx="366" cy="334" r="1.8" fill="#FFFFFF"></circle></g>
              <g class="spark-r2"><line x1="362" y1="344" x2="358" y2="332" stroke="#F26A38" stroke-width="2" stroke-linecap="round"></line><circle cx="358" cy="332" r="1.6" fill="#FFE082"></circle></g>
              <g class="spark-r3"><line x1="362" y1="344" x2="370" y2="336" stroke="#FFAB40" stroke-width="1.8" stroke-linecap="round"></line><circle cx="370" cy="336" r="1.5" fill="#FFFFFF"></circle></g>
              <g class="spark-r4"><line x1="362" y1="344" x2="360" y2="330" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"></line></g>
              <g class="spark-r5"><line x1="362" y1="344" x2="371" y2="339" stroke="#F26A38" stroke-width="1.8" stroke-linecap="round"></line></g>
            </g>

            <g font-family="JetBrains Mono, monospace" font-size="9" fill="#87918A" letter-spacing="0.08em">
              <text x="64" y="484">HV-R1 // HEAVY 6-AXIS</text>
              <text x="458" y="484">HV-R2 // PRECISION 5-AXIS</text>
            </g>
          </svg>
          <canvas id="hv-hero-3d" class="absolute inset-0 w-full h-full" style="filter:drop-shadow(0 24px 40px rgba(0,0,0,.55))"></canvas>
        </div>
      </div>

      <!-- Top-right Founding Year Badge with 40px SVG Chain-Drop Subcard -->
      <div tabindex="0" aria-label="Năm thành lập 2011" class="founding-drop-wrap hidden sm:flex flex-col items-center absolute top-6 right-5 md:right-page-margin z-20 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-industrial-orange rounded-sm">
        <div class="relative z-10 w-[144px] h-9 px-3 bg-graphite/90 border border-steel-border-dark hover:border-industrial-orange rounded-sm flex items-center justify-center gap-2 transition-colors duration-state-change">
          <span class="w-2 h-2 rounded-full bg-industrial-orange" aria-hidden="true"></span>
          <span class="font-mono text-label-sm text-warm-ivory font-semibold tracking-widest tabular-nums" data-design-text-token="label-sm">2011</span>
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
          <span class="font-mono text-label-sm text-dark-primary font-semibold tracking-wider" data-design-text-token="label-sm">NĂM THÀNH LẬP</span>
        </div>
      </div>

      <div class="relative z-10 w-full max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-20">
        <div class="max-w-[700px] flex flex-col gap-gutter-lg">
          <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">
            CÔNG TY CỔ PHẦN CÔNG NGHIỆP HƯNG VIỆT
          </span>

          <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" class="font-display font-extrabold italic text-display-lg-mobile md:text-display-lg text-warm-ivory uppercase tracking-tight">
            KIẾN TẠO GIÁ TRỊ<br>
            <span class="text-industrial-orange">TỪ CÔNG NGHỆ CHẾ TẠO.</span>
          </h1>

          <p data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg" class="font-body text-body-lg text-warm-ivory/90 max-w-xl text-pretty">
            Làm chủ công nghệ. Chính xác trong từng chi tiết.<br class="hidden sm:inline"> Bền vững trong từng sản phẩm.
          </p>

          <div class="flex flex-wrap items-center gap-gutter-md pt-2">
            <a href="/capabilities" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" class="btn-gear-solid inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-industrial-orange transition-colors duration-state-change ease-state-change">
              <span data-design-text-token="label-lg">KHÁM PHÁ NĂNG LỰC</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>

            <a href="/contact" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" data-gear-color="#3E4542" class="btn-gear-outline inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-transparent text-warm-ivory border border-steel-border-dark font-label text-label-lg rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-ivory">
              <span data-design-text-token="label-lg">LIÊN HỆ NGAY</span>
            </a>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-6 mt-4 border-t border-steel-border-dark/80 bg-graphite/55 backdrop-blur-sm p-4 rounded-sm">
            <div class="sm:border-r sm:border-steel-border-dark sm:pr-4">
              <div class="font-display font-bold text-headline-md text-warm-ivory tabular-nums" data-design-text-token="headline-md">15+</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Năm kinh nghiệm</div>
            </div>
            <div class="sm:border-r sm:border-steel-border-dark sm:pr-4">
              <div class="font-display font-bold text-headline-md text-warm-ivory tabular-nums" data-design-text-token="headline-md">120+</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Nhân sự chuyên môn</div>
            </div>
            <div class="sm:border-r sm:border-steel-border-dark sm:pr-4">
              <div class="font-display font-bold text-headline-md text-warm-ivory tabular-nums" data-design-text-token="headline-md">5.000 m²</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Nhà xưởng hiện đại</div>
            </div>
            <div>
              <div class="font-display font-bold text-headline-md text-dark-primary tabular-nums" data-design-text-token="headline-md">±0.005 mm</div>
              <div class="font-body text-body-sm text-dark-on-surface-variant mt-0.5" data-design-text-token="body-sm">Độ chính xác</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. VỀ HƯNG VIỆT – FULL-WIDTH SLANTED 4-SLIDE FACTORY SHOWCASE (WARM IVORY) -->
    <section id="gioi-thieu" class="relative overflow-hidden bg-warm-ivory text-graphite border-b border-steel-border">
      <div class="pointer-events-none absolute left-1/4 top-6 z-0 opacity-10" aria-hidden="true">
        <svg width="240" height="240" viewBox="0 0 240 240" fill="none">
          <circle cx="120" cy="120" r="84" stroke="#87918A" stroke-width="1.5" stroke-dasharray="8 5"></circle>
          <circle cx="120" cy="120" r="56" stroke="#F26A38" stroke-width="1"></circle>
          <line x1="120" y1="16" x2="120" y2="224" stroke="#87918A" stroke-width="1"></line>
          <line x1="16" y1="120" x2="224" y2="120" stroke="#87918A" stroke-width="1"></line>
        </svg>
      </div>

      <div id="about-slant-container" class="relative lg:absolute lg:inset-y-0 lg:left-[34%] lg:right-0 z-0 clip-diagonal-factory-shadow h-72 sm:h-96 lg:h-auto">
        <div class="w-full h-full clip-diagonal-factory overflow-hidden relative bg-graphite">
          <div class="about-slide is-active" data-slide="0">
            <img src="/assets/imgs/about_cnc_factory_hall.webp" alt="Toàn cảnh nhà xưởng cơ khí chính xác quy mô lớn của Hưng Việt" class="w-full h-full object-cover object-center">
          </div>
          <div class="about-slide" data-slide="1">
            <img src="/assets/imgs/about_5_axis_cnc_machining.webp" alt="Hệ thống máy phay CNC 5 trục và kho dao tự động tại Hưng Việt" class="w-full h-full object-cover object-center">
          </div>
          <div class="about-slide" data-slide="2">
            <img src="/assets/imgs/about_automated_robot_line.webp" alt="Dây chuyền sản xuất tự động tích hợp nhiều cánh tay robot công nghiệp" class="w-full h-full object-cover object-center">
          </div>
          <div class="about-slide" data-slide="3">
            <img src="/assets/imgs/about_cmm_quality_inspection_team.webp" alt="Đội ngũ kỹ sư Hưng Việt đo kiểm chi tiết cơ khí trên máy CMM" class="w-full h-full object-cover object-center">
          </div>

          <div class="absolute inset-0 bg-gradient-to-l from-graphite/65 via-graphite/15 to-graphite/25 pointer-events-none z-10"></div>

          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-20" aria-hidden="true">
            <line x1="22" y1="0" x2="0" y2="100" stroke="#F26A38" stroke-width="0.6" stroke-opacity="0.85"></line>
          </svg>
        </div>

        <!-- Elongated Interlocking Mechanical Coupling Along the Diagonal Slant -->
        <div class="hidden lg:block pointer-events-none absolute inset-0 z-30 overflow-visible" aria-hidden="true">
          <div id="slant-axis-stage" class="absolute overflow-visible" style="left: 11%; top: 50%; width: 56px; height: 560px; transform: translate(-50%, -50%) rotate(19.5deg);">
            <svg viewBox="0 0 56 560" fill="none" class="w-full h-full overflow-visible drop-shadow-lg">
              <g id="slant-part-top" style="transform: translateY(-48px);">
                <rect x="16" y="-80" width="24" height="290" fill="#202622" stroke="#87918A" stroke-width="1.5"></rect>
                <rect x="20" y="-80" width="16" height="275" fill="#171C1A"></rect>
                <rect x="13" y="135" width="30" height="36" rx="2" fill="#F26A38" stroke="#171C1A" stroke-width="1.5"></rect>
                <line x1="13" y1="147" x2="43" y2="147" stroke="#171C1A" stroke-width="1.5"></line>
                <line x1="13" y1="159" x2="43" y2="159" stroke="#171C1A" stroke-width="1.5"></line>
                <rect x="10" y="182" width="36" height="44" rx="2" fill="#2E3530" stroke="#F1F0EA" stroke-width="1.5"></rect>
                <path d="M 10 226 L 10 274 L 20 274 L 20 250 L 28 240 L 36 250 L 36 274 L 46 274 L 46 226 Z" fill="#171C1A" stroke="#F26A38" stroke-width="1.8"></path>
                <circle cx="28" cy="204" r="4" fill="#F26A38"></circle>
              </g>

              <g id="slant-part-bottom" style="transform: translateY(48px);">
                <rect x="18" y="330" width="20" height="310" fill="#2E3530" stroke="#87918A" stroke-width="1.5"></rect>
                <rect x="23" y="330" width="10" height="310" fill="#87918A" fill-opacity="0.35"></rect>
                <rect x="12" y="370" width="32" height="28" rx="2" fill="#F26A38" stroke="#171C1A" stroke-width="1.5"></rect>
                <rect x="14" y="310" width="28" height="24" rx="1" fill="#202622" stroke="#F1F0EA" stroke-width="1.5"></rect>
                <path d="M 21 310 L 21 254 L 28 242 L 35 254 L 35 310 Z" fill="#F1F0EA" stroke="#171C1A" stroke-width="1.5"></path>
                <line x1="28" y1="248" x2="28" y2="306" stroke="#F26A38" stroke-width="2"></line>
              </g>

              <g id="slant-spark" class="opacity-0 transition-opacity duration-300">
                <circle cx="28" cy="260" r="24" stroke="#F26A38" stroke-width="2.5" stroke-dasharray="5 4"></circle>
                <circle cx="28" cy="260" r="9" fill="#F26A38" fill-opacity="0.65"></circle>
              </g>
            </svg>
            <canvas id="hv-slant-3d" style="position:absolute;top:0;left:50%;transform:translateX(-50%);height:100%;aspect-ratio:150/560;filter:drop-shadow(0 10px 16px rgba(0,0,0,.4))"></canvas>
          </div>
        </div>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-20">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-4 flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider font-semibold" data-design-text-token="label-sm">VỀ HƯNG VIỆT</span>
            </div>

            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              Năng lực sản xuất thực tế từ nền tảng kỹ thuật <span class="text-light-primary">Việt Nam.</span>
            </h2>

            <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Công ty Cổ phần Công nghiệp Hưng Việt tự hào là đơn vị hàng đầu trong lĩnh vực cơ khí chính xác và tự động hóa, luôn tiên phong ứng dụng công nghệ hiện đại để mang đến những giải pháp sản xuất tối ưu cho khách hàng.
            </p>

            <div class="pt-2">
              <a href="/about" data-gear-color="#171C1A" class="btn-gear-outline inline-flex items-center gap-2 px-5 py-2.5 border border-graphite text-graphite font-label text-label-lg rounded-sm">
                <span data-design-text-token="label-lg">TÌM HIỂU THÊM</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>

          <div class="hidden lg:block lg:col-span-5" aria-hidden="true"></div>

          <div id="tech-counters" class="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3 relative z-20" role="tablist" aria-label="Thông số nổi bật theo từng slide nhà máy">
            <button type="button" role="tab" aria-selected="true" data-slide-target="0" class="steel-pill relative text-left px-4 py-3 bg-graphite border-2 border-industrial-orange rounded-sm shadow-xl transition-all duration-state-change lg:-translate-x-2">
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 right-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 right-1.5" aria-hidden="true"></span>
              <div class="flex items-center justify-between gap-2 px-1">
                <div>
                  <div class="font-display font-extrabold text-headline-md text-dark-primary tabular-nums leading-none"><span class="counter-val" data-target="140">140</span>+</div>
                  <div class="font-body text-body-sm text-warm-ivory mt-1">Dự án tiêu biểu</div>
                </div>
                <span class="font-mono text-label-sm text-dark-primary">01</span>
              </div>
            </button>

            <button type="button" role="tab" aria-selected="false" data-slide-target="1" class="steel-pill relative text-left px-4 py-3 bg-graphite border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm shadow-lg transition-all duration-state-change">
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 right-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 right-1.5" aria-hidden="true"></span>
              <div class="flex items-center justify-between gap-2 px-1">
                <div>
                  <div class="font-display font-extrabold text-headline-md text-warm-ivory tabular-nums leading-none"><span class="counter-val" data-target="98.5" data-decimals="1">98.5</span>%</div>
                  <div class="font-body text-body-sm text-dark-on-surface-variant mt-1">Tỷ lệ đạt chuẩn</div>
                </div>
                <span class="font-mono text-label-sm text-dark-on-surface-variant">02</span>
              </div>
            </button>

            <button type="button" role="tab" aria-selected="false" data-slide-target="2" class="steel-pill relative text-left px-4 py-3 bg-graphite border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm shadow-lg transition-all duration-state-change">
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 right-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 right-1.5" aria-hidden="true"></span>
              <div class="flex items-center justify-between gap-2 px-1">
                <div>
                  <div class="font-display font-extrabold text-headline-md text-warm-ivory tabular-nums leading-none"><span class="counter-val" data-target="48">48</span></div>
                  <div class="font-body text-body-sm text-dark-on-surface-variant mt-1">Đối tác lớn</div>
                </div>
                <span class="font-mono text-label-sm text-dark-on-surface-variant">03</span>
              </div>
            </button>

            <button type="button" role="tab" aria-selected="false" data-slide-target="3" class="steel-pill relative text-left px-4 py-3 bg-graphite border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm shadow-lg transition-all duration-state-change">
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute top-1.5 right-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 left-1.5" aria-hidden="true"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-steel-gray absolute bottom-1.5 right-1.5" aria-hidden="true"></span>
              <div class="flex items-center justify-between gap-2 px-1">
                <div>
                  <div class="font-display font-extrabold text-headline-md text-warm-ivory tabular-nums leading-none"><span class="counter-val" data-target="15">15</span>+</div>
                  <div class="font-body text-body-sm text-dark-on-surface-variant mt-1">Năm phát triển</div>
                </div>
                <span class="font-mono text-label-sm text-dark-on-surface-variant">04</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. NĂNG LỰC SẢN XUẤT – ENGINEERING BEYOND LIMITS (DARK GRAPHITE + CNC SPARKS) -->
    <section id="nang-luc" class="relative overflow-hidden bg-graphite text-warm-ivory border-b border-steel-border-dark">
      <div class="relative lg:absolute lg:inset-y-0 lg:left-[24%] lg:right-[24%] z-0 overflow-hidden h-64 sm:h-80 lg:h-auto">
        <img src="/assets/imgs/capabilities_precision_cnc_machining.webp" alt="Trục chính CNC tốc độ cao gia công chi tiết kim loại với tia lửa công nghiệp" class="w-full h-full object-cover object-center">
        <div class="hidden lg:block absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-graphite via-graphite/80 to-transparent pointer-events-none"></div>
        <div class="hidden lg:block absolute inset-y-0 right-0 w-2/5 bg-gradient-to-l from-graphite via-graphite/80 to-transparent pointer-events-none"></div>
        <div class="lg:hidden absolute inset-0 bg-gradient-to-b from-graphite/40 via-transparent to-graphite pointer-events-none"></div>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin py-section-mobile lg:py-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-4 flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">NĂNG LỰC SẢN XUẤT</span>
            </div>

            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-warm-ivory uppercase" data-design-text-token="display-md">
              ENGINEERING<br>
              <span class="text-industrial-orange">BEYOND LIMITS.</span>
            </h2>

            <p class="font-body text-body-md text-dark-on-surface-variant text-pretty" data-design-text-token="body-md">
              Chúng tôi sở hữu năng lực sản xuất vượt trội, đáp ứng mọi yêu cầu khắt khe nhất.
            </p>

            <div class="pt-2">
              <a href="/capabilities" class="btn-gear-solid inline-flex items-center gap-2 px-5 py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm hover:bg-industrial-orange-hover transition-colors duration-state-change">
                <span data-design-text-token="label-lg">KHÁM PHÁ CHI TIẾT</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>

          <div class="hidden lg:block lg:col-span-4" aria-hidden="true"></div>

          <div class="lg:col-span-4 flex flex-col gap-gutter-lg">
            <div class="flex items-center gap-gutter-md">
              <div class="w-12 h-12 rounded-full border border-industrial-orange/70 bg-graphite-elevated flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-dark-primary text-headline-sm" aria-hidden="true">precision_manufacturing</span>
              </div>
              <div>
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">CNC Precision Machining</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Gia công chính xác bằng CNC</p>
              </div>
            </div>

            <div class="flex items-center gap-gutter-md">
              <div class="w-12 h-12 rounded-full border border-industrial-orange/70 bg-graphite-elevated flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-dark-primary text-headline-sm" aria-hidden="true">smart_toy</span>
              </div>
              <div>
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Industrial Robotics</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Tự động hóa sản xuất</p>
              </div>
            </div>

            <div class="flex items-center gap-gutter-md">
              <div class="w-12 h-12 rounded-full border border-industrial-orange/70 bg-graphite-elevated flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-dark-primary text-headline-sm" aria-hidden="true">settings_suggest</span>
              </div>
              <div>
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Smart Manufacturing</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Sản xuất thông minh</p>
              </div>
            </div>

            <div class="flex items-center gap-gutter-md">
              <div class="w-12 h-12 rounded-full border border-industrial-orange/70 bg-graphite-elevated flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-dark-primary text-headline-sm" aria-hidden="true">construction</span>
              </div>
              <div>
                <h3 class="font-headline font-bold text-headline-sm text-warm-ivory" data-design-text-token="headline-sm">Custom Metal Fabrication</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Chế tạo theo yêu cầu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. CẤU TẠO CHI TIẾT – EXPLODED 3D GEARBOX & CALLOUT SPECS OVER BLUEPRINTS (WARM IVORY) -->
    <section id="san-pham" class="relative overflow-hidden bg-warm-ivory text-graphite py-section-mobile lg:py-24 border-b border-steel-border">
      <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div class="absolute inset-0 industrial-grid opacity-55"></div>
        <svg viewBox="0 0 1440 640" class="w-full h-full object-cover opacity-25" preserveAspectRatio="xMidYMid slice" fill="none">
          <g transform="translate(220, 440) rotate(-6)">
            <rect x="-200" y="-150" width="400" height="300" stroke="#87918A" stroke-width="1" stroke-dasharray="6 4"></rect>
            <circle cx="0" cy="0" r="108" stroke="#87918A" stroke-width="1.4"></circle>
            <circle cx="0" cy="0" r="76" stroke="#F26A38" stroke-width="1" stroke-dasharray="5 4"></circle>
            <circle cx="0" cy="0" r="42" stroke="#87918A" stroke-width="1.2"></circle>
            <line x1="-140" y1="0" x2="140" y2="0" stroke="#87918A" stroke-width="0.9" stroke-dasharray="8 4"></line>
            <line x1="0" y1="-140" x2="0" y2="140" stroke="#87918A" stroke-width="0.9" stroke-dasharray="8 4"></line>
            <text x="-185" y="-128" fill="#87918A" font-family="JetBrains Mono, monospace" font-size="10">DWG-01 // SECTION A-A</text>
          </g>

          <g transform="translate(760, 170) rotate(4)">
            <rect x="-260" y="-140" width="520" height="280" stroke="#87918A" stroke-width="1"></rect>
            <circle cx="-90" cy="0" r="95" stroke="#87918A" stroke-width="1.3" stroke-dasharray="10 5"></circle>
            <circle cx="-90" cy="0" r="64" stroke="#F26A38" stroke-width="1"></circle>
            <path d="M 40 -70 L 210 -70 L 210 -32 L 155 -32 L 155 32 L 210 32 L 210 70 L 40 70 Z" stroke="#87918A" stroke-width="1.2"></path>
            <line x1="40" y1="0" x2="230" y2="0" stroke="#F26A38" stroke-width="0.9" stroke-dasharray="6 4"></line>
            <text x="-245" y="-118" fill="#87918A" font-family="JetBrains Mono, monospace" font-size="10">CAD // HV-GEARBOX-400 [TOL ±0.005]</text>
          </g>

          <g transform="translate(1160, 470) rotate(-3)">
            <rect x="-240" y="-130" width="480" height="260" stroke="#87918A" stroke-width="1" stroke-dasharray="4 4"></rect>
            <circle cx="90" cy="0" r="82" stroke="#87918A" stroke-width="1.2"></circle>
            <circle cx="90" cy="0" r="52" stroke="#F26A38" stroke-width="1.1" stroke-dasharray="4 3"></circle>
            <line x1="-200" y1="0" x2="200" y2="0" stroke="#87918A" stroke-width="0.9"></line>
            <line x1="-180" y1="-50" x2="-40" y2="-50" stroke="#F26A38" stroke-width="0.9"></line>
            <line x1="-180" y1="50" x2="-40" y2="50" stroke="#F26A38" stroke-width="0.9"></line>
            <text x="-220" y="-108" fill="#87918A" font-family="JetBrains Mono, monospace" font-size="10">ISO 2768-f // 58 HRC</text>
          </g>
        </svg>
      </div>

      <div class="relative max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-4 flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider font-semibold" data-design-text-token="label-sm">CẤU TẠO CHI TIẾT – ĐỘ CHÍNH XÁC VƯỢT TRỘI</span>
            </div>

            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              Giải pháp cơ khí toàn diện cho mọi ngành công nghiệp.
            </h2>

            <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Từ các chi tiết cơ khí chính xác đến hệ thống tự động hóa phức tạp, Hưng Việt luôn mang đến giải pháp tối ưu và chất lượng vượt trội.
            </p>

            <div class="pt-2">
              <a href="/products" data-gear-color="#171C1A" class="btn-gear-outline inline-flex items-center gap-2 px-5 py-2.5 border border-graphite text-graphite font-label text-label-lg rounded-sm">
                <span data-design-text-token="label-lg">XEM TẤT CẢ SẢN PHẨM</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-8 lg:-mr-12 relative">
            <div class="relative py-10 lg:py-16">
              <img src="/assets/imgs/products_exploded_gearbox_3d_assembly.webp" alt="Cấu tạo chi tiết hộp số cơ khí 3D tách lớp độ chính xác cao của Hưng Việt" class="w-full h-auto block mx-auto drop-shadow-2xl select-none">

              <!-- Desktop CAD Leader Lines & Blinking Target Pins -->
              <svg viewBox="0 0 800 450" class="hidden lg:block pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
                <polyline points="118,54 118,92 265,132" fill="none" stroke="#F26A38" stroke-width="1.6"></polyline>
                <circle cx="265" cy="132" r="7" fill="none" stroke="#F26A38" stroke-width="1.5" class="anim-pin-ripple"></circle>
                <circle cx="265" cy="132" r="4.5" fill="#F26A38" stroke="#171C1A" stroke-width="1.5" class="anim-pin-core"></circle>

                <polyline points="420,46 420,120 532,238" fill="none" stroke="#F26A38" stroke-width="1.6"></polyline>
                <circle cx="532" cy="238" r="7" fill="none" stroke="#F26A38" stroke-width="1.5" class="anim-pin-ripple" style="animation-delay: 0.4s;"></circle>
                <circle cx="532" cy="238" r="4.5" fill="#F26A38" stroke="#171C1A" stroke-width="1.5" class="anim-pin-core" style="animation-delay: 0.4s;"></circle>

                <polyline points="455,392 455,355 612,344" fill="none" stroke="#F26A38" stroke-width="1.6"></polyline>
                <circle cx="612" cy="344" r="7" fill="none" stroke="#F26A38" stroke-width="1.5" class="anim-pin-ripple" style="animation-delay: 0.8s;"></circle>
                <circle cx="612" cy="344" r="4.5" fill="#F26A38" stroke="#171C1A" stroke-width="1.5" class="anim-pin-core" style="animation-delay: 0.8s;"></circle>

                <polyline points="688,54 688,108 598,142" fill="none" stroke="#F26A38" stroke-width="1.6"></polyline>
                <circle cx="598" cy="142" r="7" fill="none" stroke="#F26A38" stroke-width="1.5" class="anim-pin-ripple" style="animation-delay: 1.2s;"></circle>
                <circle cx="598" cy="142" r="4.5" fill="#F26A38" stroke="#171C1A" stroke-width="1.5" class="anim-pin-core" style="animation-delay: 1.2s;"></circle>
              </svg>

              <!-- Floating Callout Tag Cards (Desktop) -->
              <div class="hidden lg:block">
                <div class="anim-tag-float-a absolute left-[4%] top-2 bg-graphite text-warm-ivory px-3.5 py-2 rounded-sm border-l-2 border-industrial-orange shadow-lg">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant block leading-none">ĐỘ BỀN KÉO</span>
                  <span class="font-mono text-mono-md text-warm-ivory font-semibold tabular-nums">≥ 620 MPa</span>
                </div>

                <div class="anim-tag-float-b absolute left-[43%] top-1 bg-graphite text-warm-ivory px-3.5 py-2 rounded-sm border-l-2 border-industrial-orange shadow-lg" style="animation-delay: 0.9s;">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant block leading-none">ĐỘ CỨNG BÁNH RĂNG</span>
                  <span class="font-mono text-mono-md text-warm-ivory font-semibold tabular-nums">58 HRC</span>
                </div>

                <div class="anim-tag-float-a absolute left-[45%] bottom-2 bg-graphite text-warm-ivory px-3.5 py-2 rounded-sm border-l-2 border-industrial-orange shadow-lg" style="animation-delay: 1.6s;">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant block leading-none">DUNG SAI GIA CÔNG</span>
                  <span class="font-mono text-mono-md text-dark-primary font-semibold tabular-nums">± 0.005 mm</span>
                </div>

                <div class="anim-tag-float-b absolute right-[3%] top-2 bg-graphite text-warm-ivory px-3.5 py-2 rounded-sm border-l-2 border-industrial-orange shadow-lg" style="animation-delay: 2.2s;">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant block leading-none">VẬT LIỆU TRỤC</span>
                  <span class="font-body text-body-sm text-warm-ivory font-semibold">Thép hợp kim</span>
                </div>
              </div>
            </div>

            <!-- Mobile Clean Spec Grid -->
            <div class="grid grid-cols-2 gap-2.5 lg:hidden mt-2">
              <div class="bg-graphite text-warm-ivory px-3 py-2 rounded-sm border-l-2 border-industrial-orange">
                <span class="font-mono text-label-sm text-dark-on-surface-variant block">ĐỘ BỀN KÉO</span>
                <span class="font-mono text-mono-md text-warm-ivory font-semibold tabular-nums">≥ 620 MPa</span>
              </div>
              <div class="bg-graphite text-warm-ivory px-3 py-2 rounded-sm border-l-2 border-industrial-orange">
                <span class="font-mono text-label-sm text-dark-on-surface-variant block">ĐỘ CỨNG</span>
                <span class="font-mono text-mono-md text-warm-ivory font-semibold tabular-nums">58 HRC</span>
              </div>
              <div class="bg-graphite text-warm-ivory px-3 py-2 rounded-sm border-l-2 border-industrial-orange">
                <span class="font-mono text-label-sm text-dark-on-surface-variant block">DUNG SAI</span>
                <span class="font-mono text-mono-md text-dark-primary font-semibold tabular-nums">± 0.005 mm</span>
              </div>
              <div class="bg-graphite text-warm-ivory px-3 py-2 rounded-sm border-l-2 border-industrial-orange">
                <span class="font-mono text-label-sm text-dark-on-surface-variant block">VẬT LIỆU</span>
                <span class="font-body text-body-sm text-warm-ivory font-semibold">Thép hợp kim</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. VẬT LIỆU CHẾ TẠO – INDUSTRIAL MATERIAL LAB SHOWCASE (DARK GRAPHITE) -->
    <section id="vat-lieu" class="relative overflow-hidden bg-graphite text-warm-ivory py-section-mobile lg:py-24 border-b border-steel-border-dark">
      <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div class="absolute inset-0 industrial-grid opacity-55"></div>
        <svg width="460" height="460" viewBox="0 0 460 460" fill="none" class="absolute -right-20 -bottom-20 opacity-15">
          <g class="anim-gear-cw" transform="translate(230,230)">
            <circle cx="0" cy="0" r="180" stroke="#87918A" stroke-width="1.2" stroke-dasharray="10 6"></circle>
            <circle cx="0" cy="0" r="130" stroke="#F26A38" stroke-width="1" stroke-dasharray="4 6"></circle>
          </g>
        </svg>
      </div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-10 items-center">
          <div class="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div class="flex flex-col gap-gutter-md">
              <div class="flex items-center gap-2.5">
                <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
                <span class="font-mono text-label-sm text-dark-primary uppercase tracking-wider" data-design-text-token="label-sm">VẬT LIỆU CHẾ TẠO</span>
              </div>

              <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-warm-ivory text-balance" data-design-text-token="display-md">
                Đa dạng vật liệu,<br>đáp ứng mọi nhu cầu.
              </h2>

              <p class="font-body text-body-md text-dark-on-surface-variant text-pretty" data-design-text-token="body-md">
                Linh hoạt trong lựa chọn, tối ưu trong ứng dụng. Mỗi phôi kim loại đều được kiểm định thành phần và độ cứng trước khi gia công CNC.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" role="tablist" aria-label="Chọn vật liệu chế tạo">
              <button type="button" role="tab" aria-selected="true" data-mat="anodized" class="mat-btn text-left p-4 bg-graphite-elevated border-2 border-industrial-orange rounded-sm transition-all duration-state-change">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="font-mono text-label-sm text-dark-primary" data-design-text-token="label-sm">01 // AL-6061</span>
                  <span class="w-4 h-4 rounded-full bg-graphite border border-steel-border-dark inline-block shrink-0" aria-hidden="true"></span>
                </div>
                <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Nhôm Anodize Đen</span>
              </button>

              <button type="button" role="tab" aria-selected="false" data-mat="inox" class="mat-btn text-left p-4 bg-graphite-elevated/60 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">02 // SUS304</span>
                  <span class="w-4 h-4 rounded-full bg-steel-gray border border-warm-ivory/40 inline-block shrink-0" aria-hidden="true"></span>
                </div>
                <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Inox 304 Xước Mờ</span>
              </button>

              <button type="button" role="tab" aria-selected="false" data-mat="nickel" class="mat-btn text-left p-4 bg-graphite-elevated/60 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">03 // S45C-NI</span>
                  <span class="w-4 h-4 rounded-full bg-warm-ivory/80 border border-steel-border-dark inline-block shrink-0" aria-hidden="true"></span>
                </div>
                <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Thép Mạ Niken</span>
              </button>

              <button type="button" role="tab" aria-selected="false" data-mat="brass" class="mat-btn text-left p-4 bg-graphite-elevated/60 border border-steel-border-dark hover:border-industrial-orange/70 rounded-sm transition-all duration-state-change">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">04 // C36000</span>
                  <span class="w-4 h-4 rounded-full bg-amber-500/80 border border-steel-border-dark inline-block shrink-0" aria-hidden="true"></span>
                </div>
                <span class="font-headline font-bold text-headline-sm text-warm-ivory block" data-design-text-token="headline-sm">Đồng Thau</span>
              </button>
            </div>

            <div class="pt-1">
              <a href="/materials" class="btn-gear-outline inline-flex items-center gap-2 px-5 py-2.5 border border-steel-border-dark text-warm-ivory font-label text-label-lg rounded-sm">
                <span data-design-text-token="label-lg">KHÁM PHÁ VẬT LIỆU &amp; XỬ LÝ BỀ MẶT</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-7">
            <div class="bg-graphite-elevated border border-steel-border-dark rounded-sm overflow-hidden shadow-2xl">
              <div class="relative aspect-[16/10] overflow-hidden bg-graphite">
                <img id="mat-preview-img" src="/assets/imgs/material_anodized_black_aluminum_6061.webp" alt="Chi tiết mặt bích CNC gia công bằng Nhôm Anodize Đen" class="w-full h-full object-cover">
                <img id="mat-preview-img-out" src="/assets/imgs/material_anodized_black_aluminum_6061.webp" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-0 z-0">

                <span class="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-industrial-orange" aria-hidden="true"></span>
                <span class="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-industrial-orange" aria-hidden="true"></span>

                <div class="absolute top-4 left-6 flex items-center gap-2 px-3 py-1 bg-graphite/95 border border-steel-border-dark rounded-sm">
                  <span class="w-2 h-2 rounded-full bg-industrial-orange" aria-hidden="true"></span>
                  <span id="mat-preview-code" class="font-mono text-label-sm text-warm-ivory" data-design-text-token="label-sm">MAT-01 // AL-6061 ANODIZED BLACK</span>
                </div>

                <div class="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-2">
                  <div class="bg-graphite/95 border border-steel-border-dark px-3.5 py-2 rounded-sm">
                    <span class="font-mono text-label-sm text-dark-primary block" data-design-text-token="label-sm">ĐẶC TÍNH BỀ MẶT</span>
                    <span id="mat-finish" class="font-body text-body-md text-warm-ivory font-medium">Lớp oxit Anodize 25 µm · Đen mờ chống lóa</span>
                  </div>
                </div>
              </div>

              <div class="p-5 md:p-6 border-t border-steel-border-dark grid grid-cols-2 sm:grid-cols-4 gap-4 items-start">
                <div>
                  <span class="font-mono text-label-sm text-dark-on-surface-variant block mb-1" data-design-text-token="label-sm">ĐỘ BỀN KÉO</span>
                  <span id="mat-tensile" class="font-mono text-mono-md text-warm-ivory font-semibold tabular-nums block">≥ 310 MPa</span>
                  <div class="w-full h-1 bg-graphite mt-2 rounded-sm overflow-hidden">
                    <div id="mat-tensile-bar" class="h-full bg-industrial-orange transition-all duration-500" style="width: 52%;"></div>
                  </div>
                </div>

                <div>
                  <span class="font-mono text-label-sm text-dark-on-surface-variant block mb-1" data-design-text-token="label-sm">ĐỘ CỨNG</span>
                  <span id="mat-hardness" class="font-mono text-mono-md text-dark-primary font-semibold tabular-nums block">95 HB / 60 HRC</span>
                </div>

                <div>
                  <span class="font-mono text-label-sm text-dark-on-surface-variant block mb-1" data-design-text-token="label-sm">CHỐNG ĂN MÒN</span>
                  <span id="mat-corrosion" class="font-body text-body-sm text-warm-ivory font-medium block">Rất tốt</span>
                </div>

                <div>
                  <span class="font-mono text-label-sm text-dark-on-surface-variant block mb-1" data-design-text-token="label-sm">ỨNG DỤNG</span>
                  <span id="mat-app" class="font-body text-body-sm text-warm-ivory font-medium block">Khung robot, đồ gá</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. QUY TRÌNH SẢN XUẤT – 5-STAGE ENGINEERING PIPELINE (WARM IVORY) -->
    <section id="quy-trinh" class="relative overflow-hidden bg-warm-ivory text-graphite py-section-mobile lg:py-24 border-b border-steel-border">
      <div class="pointer-events-none absolute inset-0 industrial-grid opacity-35" aria-hidden="true"></div>

      <div class="relative z-10 max-w-[1360px] mx-auto px-5 md:px-page-margin">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-10 lg:mb-12">
          <div class="max-w-2xl flex flex-col gap-gutter-md">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-1 bg-industrial-orange inline-block" aria-hidden="true"></span>
              <span class="font-mono text-label-sm text-graphite uppercase tracking-wider font-semibold" data-design-text-token="label-sm">QUY TRÌNH SẢN XUẤT</span>
            </div>

            <h2 class="font-display font-extrabold text-display-md-mobile md:text-display-md text-graphite text-balance" data-design-text-token="display-md">
              Quy trình chuyên nghiệp,<br>chất lượng vượt trội.
            </h2>

            <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Từ bản vẽ kỹ thuật đến sản phẩm hoàn thiện, kiểm soát chặt chẽ ở mọi công đoạn theo tiêu chuẩn đo lường công nghiệp.
            </p>
          </div>

          <div class="bg-graphite text-warm-ivory px-5 py-4 rounded-sm border-l-4 border-industrial-orange grid grid-cols-2 gap-6 shrink-0 shadow-md">
            <div>
              <span class="font-mono text-label-sm text-dark-on-surface-variant block" data-design-text-token="label-sm">TIÊU CHUẨN QC</span>
              <span class="font-mono text-mono-md text-warm-ivory font-semibold tabular-nums">ISO 9001 // IATF 16949</span>
            </div>
            <div>
              <span class="font-mono text-label-sm text-dark-on-surface-variant block" data-design-text-token="label-sm">ĐÚNG HẠN GIAO HÀNG</span>
              <span class="font-mono text-mono-md text-dark-primary font-semibold tabular-nums">99.4% OTD</span>
            </div>
          </div>
        </div>

        <div class="relative">
          <div class="hidden lg:block absolute top-10 left-8 right-8 h-0.5 bg-steel-border z-0 overflow-hidden" aria-hidden="true">
            <div class="anim-pipeline-pulse absolute top-0 h-full w-24 bg-gradient-to-r from-transparent via-industrial-orange to-transparent"></div>
          </div>

          <div class="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <article class="bg-light-surface-container-low border border-steel-border hover:border-industrial-orange rounded-sm p-5 flex flex-col justify-between gap-4 transition-colors duration-state-change shadow-sm">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <div class="w-10 h-10 rounded-sm bg-warm-ivory border border-steel-border flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-graphite text-title-md" aria-hidden="true">forum</span>
                  </div>
                  <span class="font-mono text-label-sm bg-graphite text-warm-ivory px-2.5 py-0.5 rounded-sm tabular-nums" data-design-text-token="label-sm">01 // REQ</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mb-1.5" data-design-text-token="headline-sm">Tư vấn yêu cầu</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant">Phân tích bản vẽ 2D/3D, điều kiện làm việc và tối ưu chi phí vật liệu.</p>
              </div>
              <div class="pt-3 border-t border-steel-border/80 flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                <span>ĐẦU RA</span>
                <span class="text-graphite font-semibold">DFM Report</span>
              </div>
            </article>

            <article class="bg-light-surface-container-low border border-steel-border hover:border-industrial-orange rounded-sm p-5 flex flex-col justify-between gap-4 transition-colors duration-state-change shadow-sm">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <div class="w-10 h-10 rounded-sm bg-warm-ivory border border-steel-border flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-graphite text-title-md" aria-hidden="true">design_services</span>
                  </div>
                  <span class="font-mono text-label-sm bg-graphite text-warm-ivory px-2.5 py-0.5 rounded-sm tabular-nums" data-design-text-token="label-sm">02 // CAD</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mb-1.5" data-design-text-token="headline-sm">Thiết kế kỹ thuật</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant">Mô phỏng kết cấu 3D, tính toán dung sai và lập trình đường chạy dao CAM.</p>
              </div>
              <div class="pt-3 border-t border-steel-border/80 flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                <span>ĐẦU RA</span>
                <span class="text-graphite font-semibold">CAD / G-Code</span>
              </div>
            </article>

            <article class="bg-light-surface-container-low border border-steel-border hover:border-industrial-orange rounded-sm p-5 flex flex-col justify-between gap-4 transition-colors duration-state-change shadow-sm">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <div class="w-10 h-10 rounded-sm bg-warm-ivory border border-steel-border flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-graphite text-title-md" aria-hidden="true">precision_manufacturing</span>
                  </div>
                  <span class="font-mono text-label-sm bg-industrial-orange text-graphite px-2.5 py-0.5 rounded-sm font-semibold tabular-nums" data-design-text-token="label-sm">03 // CNC</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mb-1.5" data-design-text-token="headline-sm">Sản xuất tự động</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant">Gia công phay, tiện CNC 5 trục và hàn robot đồng bộ trên dây chuyền khép kín.</p>
              </div>
              <div class="pt-3 border-t border-steel-border/80 flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                <span>DUNG SAI</span>
                <span class="text-graphite font-semibold">± 0.005 mm</span>
              </div>
            </article>

            <article class="bg-light-surface-container-low border border-steel-border hover:border-industrial-orange rounded-sm p-5 flex flex-col justify-between gap-4 transition-colors duration-state-change shadow-sm">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <div class="w-10 h-10 rounded-sm bg-warm-ivory border border-steel-border flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-graphite text-title-md" aria-hidden="true">verified</span>
                  </div>
                  <span class="font-mono text-label-sm bg-graphite text-warm-ivory px-2.5 py-0.5 rounded-sm tabular-nums" data-design-text-token="label-sm">04 // QC</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mb-1.5" data-design-text-token="headline-sm">Kiểm tra chất lượng</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant">Đo kiểm kích thước 3D trên máy CMM phòng lạnh 20°C và kiểm định bề mặt từng lô.</p>
              </div>
              <div class="pt-3 border-t border-steel-border/80 flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                <span>CHỨNG CHỈ</span>
                <span class="text-graphite font-semibold">CMM &amp; PPAP Lv.3</span>
              </div>
            </article>

            <article class="bg-light-surface-container-low border border-steel-border hover:border-industrial-orange rounded-sm p-5 flex flex-col justify-between gap-4 transition-colors duration-state-change shadow-sm sm:col-span-2 lg:col-span-1">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <div class="w-10 h-10 rounded-sm bg-warm-ivory border border-steel-border flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-graphite text-title-md" aria-hidden="true">local_shipping</span>
                  </div>
                  <span class="font-mono text-label-sm bg-graphite text-warm-ivory px-2.5 py-0.5 rounded-sm tabular-nums" data-design-text-token="label-sm">05 // LOG</span>
                </div>
                <h3 class="font-headline font-bold text-headline-sm text-graphite mb-1.5" data-design-text-token="headline-sm">Đóng gói &amp; Giao hàng</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant">Đóng gói VCI chống gỉ chuẩn xuất khẩu, giao hàng nội địa và quốc tế đúng hẹn.</p>
              </div>
              <div class="pt-3 border-t border-steel-border/80 flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                <span>CAM KẾT</span>
                <span class="text-graphite font-semibold">99.4% OTD</span>
              </div>
            </article>
          </div>

          <div class="mt-8 flex justify-start">
            <a href="/process" data-gear-color="#171C1A" class="btn-gear-outline inline-flex items-center gap-2 px-5 py-2.5 border border-graphite text-graphite font-label text-label-lg rounded-sm">
              <span data-design-text-token="label-lg">XEM CHI TIẾT QUY TRÌNH 6 CÔNG ĐOẠN</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
</main>` as const;
