import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { PreviewBar } from "@/components/PreviewBar";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const archivo = Archivo({ weight: ["800", "900"], subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "x.org: Build the builders (concept preview)", template: "%s · X (concept preview)" },
  description: "Free tech training, real mentors and paid placements for young Nigerians, powered by x.store. Concept preview, working name.",
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#0A0A0A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${anton.variable} ${archivo.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <PreviewBar />
        {children}
      </body>
    </html>
  );
}
