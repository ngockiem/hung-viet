import type { Metadata } from "next";
import { RawMain } from "@/components/RawMain";
import { CtaBanner } from "@/components/CtaBanner";
import { PageEffects } from "@/components/PageEffects";
import { aboutMainHtml } from "@/lib/content/about";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Hành trình 15 năm hình thành và phát triển của Công ty Cổ phần Công nghiệp Hưng Việt từ xưởng cơ khí năm 2011 đến hệ thống 4 chi nhánh và nhà máy 5.000 m² đạt chuẩn ISO 9001.",
};

export default function Page() {
  return (
    <>
      <RawMain html={aboutMainHtml} />
      <CtaBanner />
      <PageEffects page="about" />
    </>
  );
}
