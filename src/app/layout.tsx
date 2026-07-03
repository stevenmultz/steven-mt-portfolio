import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/effects/SmoothScroll";
import LandingExperience from "@/components/effects/LandingExperience";
import InteractiveDotGrid from "@/components/effects/InteractiveDotGrid";
import GlobalCursor from "@/components/ui/GlobalCursor";
import { GeistPixelSquare } from 'geist/font/pixel';

export const metadata: Metadata = {
  title: "mulatama | Portfolio",
  description: "A space to create something. Portfolio of mulatama.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&family=Sora:wght@300;400;600;700;800&family=Syncopate:wght@400;700&family=Pixelify+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={GeistPixelSquare.variable}>
        <GlobalCursor />
        <InteractiveDotGrid />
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
      </body>
    </html>
  );
}
