import type { Metadata, Viewport } from "next";
import { Geist, Inter } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "Retailer.com — The AI Platform for Independent Grocers";
const description =
  "Grow online sales and protect margins. Retailer.com gives independent grocers a website with local SEO, commission-free ordering, a branded app and loyalty — plus supplier price comparison and smart reordering.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen bg-white text-ink">{children}</body>
    </html>
  );
}
