import type { Metadata } from "next";
import { RawMain } from "@/components/RawMain";
import { CtaBanner } from "@/components/CtaBanner";
import { PageEffects } from "@/components/PageEffects";
import { productsMainHtml } from "@/lib/content/products";

export const metadata: Metadata = {
  title: "Sản phẩm & Giải pháp B2B",
  description:
    "Hồ sơ năng lực sản xuất OEM/ODM và tự động hóa nhà máy: gia công CNC 5 trục ±0.005 mm, chế tạo máy Turnkey, tích hợp trạm Robot và đồ gá chuẩn CMM tại Hưng Việt.",
};

export default function Page() {
  return (
    <>
      <RawMain html={productsMainHtml} />
      <CtaBanner />
      <PageEffects page="products" />
    </>
  );
}
