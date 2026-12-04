import type { Metadata } from "next";
import { RawMain } from "@/components/RawMain";
import { PageEffects } from "@/components/PageEffects";
import { contactMainHtml } from "@/lib/content/contact";

export const metadata: Metadata = {
  title: "Liên hệ & Hệ thống chi nhánh",
  description:
    "Liên hệ tư vấn kỹ thuật, gửi bản vẽ RFQ và kết nối hệ thống 4 chi nhánh của Công ty Cổ phần Công nghiệp Hưng Việt tại Hà Nội, Bắc Ninh, Đà Nẵng và TP. Hồ Chí Minh.",
};

export default function Page() {
  return (
    <>
      <RawMain html={contactMainHtml} />
      <PageEffects page="contact" />
    </>
  );
}
