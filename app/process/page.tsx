import type { Metadata } from "next";
import { RawMain } from "@/components/RawMain";
import { CtaBanner } from "@/components/CtaBanner";
import { PageEffects } from "@/components/PageEffects";
import { processMainHtml } from "@/lib/content/process";

export const metadata: Metadata = {
  title: "Quy trình sản xuất & Kiểm soát chất lượng",
  description:
    "Quy trình sản xuất cơ khí chính xác khép kín 6 bước chuẩn ISO 9001:2015 và IATF 16949 tại Hưng Việt: phân tích DFM 24h, kiểm định quang phổ OES, lập trình CAM 5 trục, gia công ±0.005 mm, đo kiểm CMM và giao hàng đúng hẹn 99.4% OTD.",
};

export default function Page() {
  return (
    <>
      <RawMain html={processMainHtml} />
      <CtaBanner />
      <PageEffects page="process" />
    </>
  );
}
