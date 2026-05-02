import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "HOT-BOX — Level Up Your Ramen",
  description:
    "Premium ramen topping kits for convenience store ramen culture. Restaurant-quality toppings, vacuum-sealed, ready in 30 seconds.",
  keywords: [
    "HOT-BOX",
    "ramen",
    "premium toppings",
    "convenience store",
    "UB",
    "Mongolia",
    "food startup",
  ],
  openGraph: {
    title: "HOT-BOX — Level Up Your Ramen",
    description:
      "Premium ramen topping kits for convenience store ramen culture.",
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
      lang="en"
      className={`${inter.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0A0A0A]">
        {children}
      </body>
    </html>
  );
}
