import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PT Primaniyarta Sejahtera Abadi | Premium Garment Manufacturing",
  description:
    "Trusted Indonesian garment manufacturer since 2000 specializing in corporate uniforms, government uniforms, and custom apparel production.",
  keywords: [
    "garment manufacturer Indonesia",
    "uniform supplier Jakarta",
    "corporate uniform manufacturing",
    "government uniform production",
    "custom apparel manufacturer",
  ],
  openGraph: {
    title: "PT Primaniyarta Sejahtera Abadi",
    description:
      "Premium garment manufacturing and uniform solutions trusted by organizations across Indonesia.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
