import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Analytics } from '@vercel/analytics/next';

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/effects/SmoothScroll";

import { BASE_URL, STUDIO_NAME } from "@/constants/site";

const archivo = localFont({
  src: '../../public/fonts/Archivo-Variable.woff2',
  weight: '400 700',
  variable: '--font-archivo',
  display: 'swap',
});

const satoshi = localFont({
  src: [
    { path: '../../public/fonts/Satoshi-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/Satoshi-Medium.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-satoshi',
  display: 'swap',
});

const ibmPlexMono = localFont({
  src: [
    { path: '../../public/fonts/IBMPlexMono-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/IBMPlexMono-Medium.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-tech',
  display: 'swap',
});

const META = {
  title: `${STUDIO_NAME} - WEBSITE DEVELOPER`,
  description: `A space to create something. Portfolio of Steven Mulya (${STUDIO_NAME}).`,
} as const;

export const metadata: Metadata = {
  title: META.title,
  description: META.description,
  metadataBase: new URL(BASE_URL),
  icons: [
    {
      media: '(prefers-color-scheme: light)',
      url: '/logo-distressed-black.png',
      href: '/logo-distressed-black.png',
    },
    {
      media: '(prefers-color-scheme: dark)',
      url: '/logo-distressed.png',
      href: '/logo-distressed.png',
    },
  ],
  openGraph: {
    title: META.title,
    description: META.description,
    url: BASE_URL,
    siteName: META.title,
    type: 'website',
    images: [{ url: '/og-image.webp', width: 1200, height: 630, alt: META.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: META.title,
    description: META.description,
    images: ['/og-image.webp'],
  },
};

export const viewport = {
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${satoshi.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <SmoothScroll>
          <div className="layout-wrapper">
            <Navbar />
            <main>
              {children}
            </main>
            <Footer />
          </div>
        </SmoothScroll>
        <div className="bottom-screen-mask" aria-hidden="true" />
        <Analytics />
      </body>
    </html>
  );
}
