import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/effects/SmoothScroll";
import LandingExperience from "@/components/effects/LandingExperience";
import MobileBlocker from "@/components/layout/MobileBlocker";

import { GeistPixelSquare } from 'geist/font/pixel';

export const metadata: Metadata = {
  title: "Steven Mulya Portfolio",
  description: "A space to create something. Portfolio of mulatama.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

import { Analytics } from '@vercel/analytics/next';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{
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

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&family=Sora:wght@300;400;600;700;800&family=Syncopate:wght@400;700&family=Pixelify+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={GeistPixelSquare.variable}>
        <MobileBlocker />
        <LandingExperience />
        <SmoothScroll>
          <div className="layout-wrapper" style={{ overflowX: 'clip', width: '100%', position: 'relative', maxWidth: '100vw' }}>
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
