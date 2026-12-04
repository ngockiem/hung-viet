import type { Metadata } from "next";
import { RawMain } from "@/components/RawMain";
import { CtaBanner } from "@/components/CtaBanner";
import { PageEffects } from "@/components/PageEffects";
import { materialsMainHtml } from "@/lib/content/materials";

export const metadata: Metadata = {
  title: "Vật liệu & Xử lý bề mặt",
  description:
    "Kho phôi hợp kim nhôm, thép khuôn SKD11, Inox 304/316L, Titan Ti-6Al-4V, đồng C3604 và nhựa kỹ thuật PEEK/ESD chuẩn CO/CQ cùng dây chuyền Anodize, mạ Niken hóa và nhiệt luyện chân không tại Hưng Việt.",
};

export default function Page() {
  return (
    <>
      <RawMain html={materialsMainHtml} />
      <CtaBanner />
      <PageEffects page="materials" />
    </>
  );
}
