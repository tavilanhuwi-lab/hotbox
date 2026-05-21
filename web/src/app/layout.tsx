import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
});

const oswald = Oswald({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "HOT-BOX - Бэлэн гоймонгийн хачир бүтээгдэхүүний нээлтийн төлөвлөгөө",
  description:
    "Улаанбаатар хотод туршилтад бэлтгэж буй хөргүүртэй бэлэн гоймонгийн хачир болох HOT-BOX-ийн хэрэглэгч болон бүтээгчдэд зориулсан мэдээллийн хуудас.",
  keywords: [
    "HOT-BOX",
    "бэлэн гоймон",
    "дээд зэргийн хачир",
    "конвиненс дэлгүүр",
    "Улаанбаатар",
    "Монгол",
    "хүнсний стартап",
  ],
  openGraph: {
    title: "HOT-BOX - Бэлэн гоймонгийн хачир бүтээгдэхүүний нээлтийн төлөвлөгөө",
    description:
      "Улаанбаатар хотод туршилтад бэлтгэж буй хөргүүртэй бэлэн гоймонгийн хачир болох HOT-BOX-ийн хэрэглэгч болон бүтээгчдэд зориулсан мэдээллийн хуудас.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mn"
      className={`${inter.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background">
        {children}
      </body>
    </html>
  );
}
