import type { Metadata } from "next";
import { Lora } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "@/lib/polyfills";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/effects/SmoothScroll";
import LandingExperience from "@/components/effects/LandingExperience";
import Script from "next/script";


const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

const switzer = localFont({
  src: [
    { path: '../../public/fonts/Switzer-Light.woff2', weight: '300', style: 'normal' },
    { path: '../../public/fonts/Switzer-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/Switzer-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/Switzer-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/Switzer-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/Switzer-ExtraBold.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-switzer',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Steven Mulya | Portfolio",
  description: "A space to create something. Portfolio of Steven Mulya (mulatama).",
  openGraph: {
    title: 'Steven Mulya | Portfolio',
    description: 'A space to create something. Portfolio of Steven Mulya (mulatama).',
    url: 'https://stevenmulya.com',
    siteName: 'Steven Mulya Portfolio',
    type: 'website',
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

import { Analytics } from '@vercel/analytics/next';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${switzer.variable}`} suppressHydrationWarning>
      <head>
        <Script id="init-script" dangerouslySetInnerHTML={{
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
      <body suppressHydrationWarning>
        <LandingExperience />
        <SmoothScroll>
          <div className="layout-wrapper" style={{ overflowX: 'clip', width: '100%', position: 'relative' }}>
            <Navbar />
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
