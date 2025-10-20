import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Inter as modern alternative to Apercu
// Provides similar geometric, clean aesthetic with excellent web rendering
const inter = Inter({
  variable: "--font-apercu",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OnlyBots AI - OnlyFans, but for lonely degens.",
  description: "Experience the next generation of AI conversation with OnlyBots",
  openGraph: {
    title: "OnlyBots AI - OnlyFans, but for lonely degens.",
    description: "Experience the next generation of AI conversation with OnlyBots",
    images: [
      {
        url: "/ogggimage.png",
        width: 1200,
        height: 630,
        alt: "OnlyBots AI - Next generation AI conversation",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
