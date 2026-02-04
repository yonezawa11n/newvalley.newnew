import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "株式会社NewValley｜障害福祉・放課後等デイ・訪問介護",
  description:
    "株式会社NewValleyは、神奈川県を中心に放課後等デイサービス・訪問介護・相談支援など障害福祉事業を展開しています。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="bg-sage-50 text-slate-900 antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
