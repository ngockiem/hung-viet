import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTopButton } from "@/components/PageTopButton";

export const metadata: Metadata = {
  title: {
    default: "Công ty Cổ phần Công nghiệp Hưng Việt | Gia Công Cơ Khí Chính Xác & Tự Động Hóa",
    template: "%s | Công ty Cổ phần Công nghiệp Hưng Việt",
  },
  description:
    "Công ty Cổ phần Công nghiệp Hưng Việt (Est. 2011) — Đơn vị hàng đầu trong lĩnh vực gia công cơ khí chính xác CNC, chế tạo máy theo yêu cầu và tích hợp robot tự động hóa công nghiệp.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&family=Dancing+Script:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-graphite text-warm-ivory font-body antialiased selection:bg-industrial-orange selection:text-graphite">
        <Header />
        {children}
        <Footer />
        <PageTopButton />
      </body>
    </html>
  );
}
