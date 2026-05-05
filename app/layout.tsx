import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dragon Cloud | 企业级云计算服务",
  description:
    "Dragon Cloud 为企业提供云服务器、AI 智算、对象存储、云数据库、全球加速、安全合规与行业云解决方案。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
