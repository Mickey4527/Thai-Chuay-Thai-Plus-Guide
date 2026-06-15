import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ไทยช่วยไทยพลัส — คู่มือและเครื่องคำนวณ",
  description:
    "คู่มืออธิบายโครงการไทยช่วยไทยพลัสแบบเข้าใจง่าย พร้อมเครื่องคำนวณเงินที่ประหยัดได้ รัฐช่วย 60% คุณจ่ายแค่ 40%",
  keywords: [
    "ไทยช่วยไทยพลัส",
    "เงินดิจิทัล",
    "คนละครึ่ง",
    "รัฐช่วยจ่าย",
    "เป๋าตัง",
  ],
  openGraph: {
    title: "ไทยช่วยไทยพลัส — คู่มือและเครื่องคำนวณ",
    description:
      "รัฐช่วย 60% คุณจ่ายแค่ 40% — เช็กสิทธิ์และคำนวณเงินที่ประหยัดได้",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
