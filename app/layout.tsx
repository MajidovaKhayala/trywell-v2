import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AiAssistantFloat } from "@/components/layout/ai-assistant-float";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { siteSettings } from "@/lib/data/site-settings";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://trywell.az"),
  title: {
    default: `${siteSettings.siteName} | Outgoing turizm platforması`,
    template: `%s | ${siteSettings.siteName}`
  },
  description: siteSettings.siteDescription,
  keywords: [
    "Trywell.az",
    "tur paketləri",
    "outgoing turizm",
    "viza xidməti",
    "aviabilet",
    "Azərbaycan turizm agentliyi"
  ],
  openGraph: {
    title: siteSettings.siteName,
    description: siteSettings.siteDescription,
    type: "website",
    locale: "az_AZ",
    url: "https://trywell.az"
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: "/branding/trywell-mark.png"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${manrope.variable} ${spaceGrotesk.variable}`} lang="az">
      <body>
        <Header />
        {children}
        <Footer />
        <AiAssistantFloat />
      </body>
    </html>
  );
}
