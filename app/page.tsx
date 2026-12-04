import type { Metadata } from "next";
import Script from "next/script";
import { RawMain } from "@/components/RawMain";
import { CtaBanner } from "@/components/CtaBanner";
import { PageEffects } from "@/components/PageEffects";
import { indexMainHtml } from "@/lib/content/index";

export const metadata: Metadata = {
  title: "Công ty Cổ phần Công nghiệp Hưng Việt | Gia Công Cơ Khí Chính Xác & Tự Động Hóa",
  description:
    "Công ty Cổ phần Công nghiệp Hưng Việt (Est. 2011) — Đơn vị hàng đầu trong lĩnh vực gia công cơ khí chính xác CNC, chế tạo máy theo yêu cầu và tích hợp robot tự động hóa công nghiệp.",
};

export default function Page() {
  return (
    <>
      <RawMain html={indexMainHtml} />
      <CtaBanner />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" strategy="afterInteractive" />
      <PageEffects page="home" />
    </>
  );
}
