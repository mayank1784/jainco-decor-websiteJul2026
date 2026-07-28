import type { Metadata, Viewport } from "next";
import { Poppins, Lora } from "next/font/google";
import "./globals.css";
import { SITE_URL, organizationLd, localBusinessLd, websiteLd } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { Analytics } from "@/components/site/Analytics";
import { PWARegister } from "@/components/site/PWARegister";

export const viewport: Viewport = {
  themeColor: "#1A1A2E",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  style: ["italic", "normal"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jainco Decor — Home Furnishing Manufacturer Since 2007",
    template: "%s | Jainco Decor",
  },
  description:
    "Jainco Decor (Jain Enterprises) — home furnishing manufacturer and importer since 2007. Wholesale PVC table covers, appliance covers, mattress protectors, mats and more. Pan-India dispatch.",
  applicationName: "Jainco Decor",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    siteName: "Jainco Decor",
    url: SITE_URL,
    title: "Jainco Decor — Home Furnishing Manufacturer Since 2007",
    description:
      "Wholesale home furnishings direct from the manufacturer since 2007. Table covers, appliance covers, mats and more — Pan-India dispatch.",
    images: [{ url: "/assets/jainco-logo-transparent.png", width: 500, height: 500, alt: "Jainco Decor" }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Jainco Decor — Home Furnishing Manufacturer Since 2007",
    description: "Wholesale home furnishings direct from the manufacturer since 2007.",
  },
  icons: {
    icon: "/icons/favicon.png",
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Jainco Decor" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${lora.variable}`}>
      <body>
        <JsonLd data={[organizationLd(), localBusinessLd(), websiteLd()]} />
        {children}
        <Analytics />
        <PWARegister />
      </body>
    </html>
  );
}
