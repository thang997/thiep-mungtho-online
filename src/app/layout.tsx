import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import { CELEBRATION } from "@/lib/content";
import "./globals.css";

// Phong cách trang trọng: chữ có chân cho tiêu đề, chữ thân rõ ràng dễ đọc. Không dùng chữ viết tay.
const body = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--font-body" });
const serif = Playfair_Display({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--font-serif" });

const title = CELEBRATION.metaTitle;
const description = CELEBRATION.metaDescription;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "vi_VN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ece8e1",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${body.variable} ${serif.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
