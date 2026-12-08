import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lora } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from '@vercel/analytics/next';

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/effects/SmoothScroll";

import { BASE_URL, STUDIO_NAME } from "@/constants/site";

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

const kkTopo = localFont({
  src: '../../public/fonts/KK-Topo-Regular.woff2',
  variable: '--font-kk-topo',
  display: 'swap',
});

const switzer = localFont({
  src: [
    {
      path: '../../public/fonts/Switzer_Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Switzer_Regular.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-switzer-local',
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
      url: '/logo-black.png',
      href: '/logo-black.png',
    },
    {
      media: '(prefers-color-scheme: dark)',
      url: '/logo.png',
      href: '/logo.png',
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
  themeColor: '#0A0A0A',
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
      className={`${lora.variable} ${kkTopo.variable} ${switzer.variable}`}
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
            <div className="bottom-screen-mask" aria-hidden="true" />
          </div>
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
