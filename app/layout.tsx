import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Geist_Mono } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HamsterGirl | Faina Valentine",
    template: "%s | HamsterGirl",
  },
  description:
      "The official HamsterGirl world by Faina Valentine — cute gaming moments, cozy outfits, cats, snacks, videos, links, and collaborations.",
  keywords: [
    "HamsterGirl",
    "Faina Valentine",
    "cute gamer",
    "kawaii",
    "gaming",
    "cats",
    "YouTube",
    "TikTok",
    "Instagram",
  ],
  authors: [{ name: "Faina Valentine" }],
  creator: "Faina Valentine",
  openGraph: {
    title: "HamsterGirl | Faina Valentine",
    description:
        "Cute gaming moments, cozy outfits, cats, snacks, videos, links, and collaborations.",
    siteName: "HamsterGirl",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HamsterGirl | Faina Valentine",
    description:
        "Cute gaming moments, cozy outfits, cats, snacks, videos, links, and collaborations.",
  },
};

export const viewport: Viewport = {
  themeColor: "#ff8fc6",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html
          lang="en"
          className={`${fredoka.variable} ${nunito.variable} ${geistMono.variable}`}
      >
      <body>{children}</body>
      </html>
  );
}
