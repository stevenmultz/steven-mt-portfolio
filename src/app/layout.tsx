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
import Script from "next/script";

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Mulatama",
  description: "A space to create something. Portfolio of Steven Mulya (mulatama).",
  metadataBase: new URL("https://stevenmulya.com"),
  openGraph: {
    title: 'Mulatama',
    description: 'A space to create something. Portfolio of Steven Mulya (mulatama).',
    url: 'https://stevenmulya.com',
    siteName: 'Steven Mulya Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mulatama',
    description: 'A space to create something. Portfolio of Steven Mulya (mulatama).',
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
            if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
              window.history.scrollRestoration = 'manual';
            }
            window.scrollTo(0, 0);

            // Mute THREE.Clock deprecation warning from R3F
            if (typeof window !== 'undefined') {
              const originalWarn = console.warn;
              console.warn = function(...args) {
                if (args[0] && typeof args[0] === 'string' && args[0].includes('THREE.Clock: This module has been deprecated')) return;
                originalWarn.apply(console, args);
              };
            }
          `
        }} />
      </head>
      <body className="antialiased">
        <LandingExperience />
        <SmoothScroll>
          <div className="layout-wrapper">
            <Navbar />
            <WhatsAppFloat />
            <main className="main-content">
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
