import type { Metadata } from "next";
import { RawMain } from "@/components/RawMain";
import { CtaBanner } from "@/components/CtaBanner";
import { PageEffects } from "@/components/PageEffects";
import { capabilitiesMainHtml } from "@/lib/content/capabilities";

export const metadata: Metadata = {
  title: "Năng lực sản xuất",
  description:
    "Hệ thống 3 nhà máy 18.500 m², 85+ trung tâm gia công CNC 5 trục DMG Mori, Mazak, tiện Swiss Citizen, cắt dây Sodick EDM và phòng đo CMM Mitutoyo chuẩn ISO 9001 & IATF 16949.",
};

export default function Page() {
  return (
    <>
      <RawMain html={capabilitiesMainHtml} />
      <CtaBanner />
      <PageEffects page="capabilities" />
    </>
  );
}
