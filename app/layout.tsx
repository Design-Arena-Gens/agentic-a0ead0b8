import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Space_Grotesk, Inter } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Accrue Flow — Private Equity Liquidity Intelligence",
  description:
    "Accrue Flow guarantees zero capital call defaults for ultra-high-net-worth investors. Forecast, orchestrate, and extract hidden yield from private equity cash flows.",
  openGraph: {
    title: "Accrue Flow — Private Equity Liquidity Intelligence",
    description:
      "Impenetrable liquidity operations with AI-augmented foresight. Join the $15,000/year founding cohort.",
    url: "https://accrueflow.com",
    type: "website"
  },
  icons: {
    icon: "/favicon.ico"
  }
};

export const viewport: Viewport = {
  themeColor: "#05070d"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-midnight text-white antialiased">{children}</body>
    </html>
  );
}
