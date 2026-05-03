import type { Metadata } from "next";
import { Sarabun } from "next/font/google";
import "../styles/globals.css";

const sarabun = Sarabun({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "thai"],
  variable: "--font-sarabun",
});

export const metadata: Metadata = {
  title: "ไทยประกันชีวิต - Thai Life Insurance",
  description: "บริษัทประกันชีวิตชั้นนำของประเทศไทย ให้ความคุ้มครองที่คุณไว้วางใจได้",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${sarabun.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
