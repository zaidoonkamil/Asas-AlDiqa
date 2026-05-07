import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "شركة أساس الدقة للتجارة العامة | القرطاسية والمستلزمات المكتبية",
  description:
    "شركة أساس الدقة للتجارة العامة محدودة المسؤولية، متخصصون في توفير المواد القرطاسية والمستلزمات المكتبية في بغداد.",
  keywords: ["قرطاسية", "مستلزمات مكتبية", "بغداد", "أساس الدقة", "أدوات مكتبية"],
  openGraph: {
    title: "شركة أساس الدقة للتجارة العامة",
    description: "متخصصون في توفير أجود أنواع المواد القرطاسية والمستلزمات المكتبية",
    locale: "ar_IQ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
