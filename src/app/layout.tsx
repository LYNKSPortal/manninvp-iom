import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/lib/siteConfig";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.businessName} | Veterinary Physiotherapy, Isle of Man`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description:
    "Professional veterinary physiotherapy for dogs, horses and other animals across the Isle of Man. Home visits for small animals, yard and stable visits for horses.",
  keywords: [
    "Veterinary Physiotherapy Isle of Man",
    "Canine Physiotherapy Isle of Man",
    "Dog Physiotherapy Isle of Man",
    "Equine Physiotherapy Isle of Man",
    "Horse Physiotherapy Isle of Man",
    "Animal Physiotherapy Isle of Man",
    "Veterinary Physiotherapist Isle of Man",
  ],
  openGraph: {
    title: siteConfig.businessName,
    description:
      "Helping animals move better, recover stronger and live more comfortably — veterinary physiotherapy for dogs, horses and other animals across the Isle of Man.",
    url: siteConfig.url,
    siteName: siteConfig.businessName,
    locale: "en_GB",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#55565d]">
        <StructuredData />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-[#37a1b2] focus:shadow-md"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1 pb-20 lg:pb-0">
          {children}
        </main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
