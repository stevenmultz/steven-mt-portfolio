import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lora } from "next/font/google";
import { Analytics } from '@vercel/analytics/next';

import "./globals.css";
import "@/lib/polyfills";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/effects/SmoothScroll";
import LandingExperience from "@/components/effects/LandingExperience";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import CRTOverlay from "@/components/effects/CRTOverlay";
import GlobalCursor from "@/components/ui/GlobalCursor";
import Script from "next/script";

import { BASE_URL } from "@/constants/site";

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "MULAWORKS STUDIO",
  description: "A space to create something. Portfolio of Steven Mulya (mulaworks).",
  metadataBase: new URL(BASE_URL),
  openGraph: {
    title: 'MULAWORKS STUDIO',
    description: 'A space to create something. Portfolio of Steven Mulya (mulaworks).',
    url: BASE_URL,
    siteName: 'Steven Mulya Portfolio',
    type: 'website',
    images: [{ url: '/og-image.webp', width: 1200, height: 630, alt: 'Mulaworks Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MULAWORKS STUDIO',
    description: 'A space to create something. Portfolio of Steven Mulya (mulaworks).',
    images: ['/og-image.webp'],
  }
};

export const viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  // maximumScale dan userScalable SENGAJA dihapus:
  // iOS Safari menonaktifkan address bar auto-hide saat user-scalable=no.
  // Tanpa ini, browser bebas menyembunyikan addressbar saat scroll ke bawah.
  viewportFit: 'cover',
};


export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={lora.variable} suppressHydrationWarning>
      <head>
        <Script id="init-script" strategy="beforeInteractive" dangerouslySetInnerHTML={{
          __html: `
            if ('scrollRestoration' in window.history) {
              window.history.scrollRestoration = 'manual';
            }
            window.scrollTo(0, 0);
          `
        }} />
      </head>
      <body className="antialiased">
        <GlobalCursor />
        <CRTOverlay />
        <LandingExperience />
        <SmoothScroll>
          <div className="layout-wrapper">
            <Navbar />
            <WhatsAppFloat />
            <main>
              {children}
            </main>
            <Footer />
          </div>
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
