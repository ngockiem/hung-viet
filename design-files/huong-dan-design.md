---
name: "Hưng Việt — Modern Industrial Corporate"
description: "Hệ thống thiết kế công nghiệp hiện đại cho Công ty Cổ phần Công nghiệp Hưng Việt, kết hợp sự vững chãi của cơ khí chính xác với độ sắc nét kỹ thuật."
---

## Overview

Hưng Việt là doanh nghiệp sản xuất cơ khí chính xác, chế tạo máy móc công nghiệp và tích hợp giải pháp robot tự động hóa tại Việt Nam. Ngôn ngữ thiết kế **Modern Industrial Corporate** thể hiện bản lĩnh kỹ thuật thực tế, nhà máy thật, kỹ sư thật — không viễn tưởng, không phô trương.

Giao diện sử dụng bố cục bất đối xứng, typography kích thước lớn, nhịp điệu xen kẽ giữa các phân khu sáng (**Warm Ivory**) và tối (**Graphite**), điểm nhấn tiết chế bằng **Industrial Orange** cho hành động chính và thông số kỹ thuật, cùng đồ họa SVG cơ khí chuyển động có kiểm soát.

## Colors

Bảng màu công nghiệp lấy cảm hứng từ xưởng gia công CNC, thép hợp kim và bảng điều khiển máy công cụ:

- **Graphite (`graphite`):** Nền tối chủ đạo cho hero, phân khu công nghệ và footer — tạo chiều sâu và độ tương phản cao cho bản vẽ kỹ thuật.
- **Warm Ivory (`warm-ivory`):** Nền sáng ấm áp thay cho trắng tinh, mang lại cảm giác vật liệu thực tế, dễ đọc cho các phần giới thiệu và năng lực sản xuất.
- **Industrial Orange (`industrial-orange`):** Màu nhấn công nghiệp dùng cho nút hành động chính, chỉ báo trạng thái hoạt động và đường dẫn kỹ thuật.
- **Steel Gray (`steel-gray`):** Màu trung tính cho thông số phụ, đường kẻ lưới kỹ thuật và viền cấu trúc.

```yaml
colors:
  graphite: "#171C1A"
  graphite-elevated: "#202622"
  industrial-orange: "#F26A38"
  industrial-orange-hover: "#D95626"
  warm-ivory: "#F1F0EA"
  warm-ivory-dim: "#E5E3DA"
  steel-gray: "#87918A"
  steel-border: "#C9CBC4"
  steel-border-dark: "#2E3530"
  light:
    primary: "#A43700"
    on-primary: "#FFFFFF"
    primary-container: "#CE4700"
    on-primary-container: "#FFFBFF"
    secondary: "#5B636E"
    on-secondary: "#FFFFFF"
    secondary-container: "#E5E3DA"
    on-secondary-container: "#171C1A"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#F1F0EA"
    on-background: "#171C1A"
    surface: "#F1F0EA"
    surface-container-low: "#EAE8E1"
    surface-container: "#E5E3DA"
    surface-container-high: "#DCD9CE"
    on-surface: "#171C1A"
    on-surface-variant: "#454C47"
    outline: "#5B636E"
    outline-variant: "#C9CBC4"
  dark:
    primary: "#F26A38"
    on-primary: "#171C1A"
    primary-container: "#D94E0A"
    on-primary-container: "#121212"
    secondary: "#87918A"
    on-secondary: "#171C1A"
    background: "#171C1A"
    on-background: "#F1F0EA"
    surface: "#171C1A"
    surface-container-low: "#1B211E"
    surface-container: "#202622"
    surface-container-high: "#2A312C"
    on-surface: "#F1F0EA"
    on-surface-variant: "#B8C0BA"
    outline: "#87918A"
    outline-variant: "#2E3530"
```

## Typography

Hệ thống chữ cơ khí công nghiệp kết hợp **Barlow Condensed** (weight 600–800) cho tiêu đề lớn mạnh mẽ, hơi hẹp và các số liệu kích thước lớn; **IBM Plex Sans** (weight 400–500) cho văn bản nội dung rõ ràng; và **JetBrains Mono** / **IBM Plex Mono** cho nhãn kỹ thuật, tọa độ và thông số dung sai. Cả ba họ font đều hỗ trợ đầy đủ bộ ký tự tiếng Việt với khoảng cách dòng tối ưu để dấu tiếng Việt không bị va chạm.

```yaml
typography:
  display-lg:
    fontFamily: "Barlow Condensed"
    fontSize: 60px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Barlow Condensed"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Barlow Condensed"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Barlow Condensed"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Barlow Condensed"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Barlow Condensed"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Barlow Condensed"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Barlow Condensed"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0.2px
  title-md:
    fontFamily: "IBM Plex Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "IBM Plex Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "IBM Plex Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "IBM Plex Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "IBM Plex Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.0px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.6px
```

## Layout & Spacing

Bố cục sử dụng lưới **12 cột bất đối xứng** trên desktop (khung chứa tối đa `1360px`, lề trang `48px` trên desktop và `20px` trên mobile). Các phân khu không chia đều 3 cột lặp lại mà xen kẽ tỷ lệ `5/7`, `7/5`, `4/8` và danh sách kỹ thuật có đường kẻ mảnh `1px` để tạo nhịp điệu thị giác mạnh mẽ.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 96px
  section-mobile: 56px
  page-margin: 48px
```

## Elevation & Depth

Thay cho bóng đổ mềm hoặc kính mờ, hệ thống sử dụng **phân tầng bề mặt sáng/tối** và **đường kẻ kỹ thuật 1px** (`steel-border` trên nền sáng, `steel-border-dark` trên nền tối). Hình ảnh thực tế được đặt gọn trong khung sắc nét, không bo tròn quá mức.

## Shapes

Ngôn ngữ hình khối sắc sảo, dứt khoát như chi tiết gia công phay CNC: bán kính bo góc nhỏ (`2px`–`4px`) cho nút bấm và khung thông số, tránh bo góc lớn mềm mại.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  full: 9999px
```

## Motion & Micro-interaction

Chuyển động cơ khí chính xác, dứt khoát. Đồ họa SVG cánh tay robot vận hành theo chu kỳ mượt mà nhưng có điểm dừng kỹ thuật rõ ràng tại vị trí gắp/thả. Tôn trọng `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  mechanical-step:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Giọng điệu:** Kỹ thuật, thực tế, đáng tin cậy, tự tin vào năng lực chế tạo. Tránh từ ngữ sáo rỗng hay khoa trương công nghệ viễn tưởng.
- **Định dạng số liệu:** Luôn dùng `tabular-nums` và đơn vị đo lường cơ khí chuẩn (`±0.005 mm`, `5 trục`, `ISO 9001:2015`, `m²`).
- **Hành động (CTA):** Dùng động từ cụ thể như *Yêu cầu báo giá kỹ thuật*, *Khám phá năng lực nhà máy*, *Liên hệ kỹ sư tư vấn*.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
