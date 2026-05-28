import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import LandingExperience from "@/components/LandingExperience";
import ScrollProgress from "@/components/ScrollProgress";
import ContactModal from "@/components/ContactModal";

export const metadata: Metadata = {
  title: "Mulatama Studio | Portfolio",
  description: "A space to create something. Portfolio of Mulatama Studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,300,400&display=swap" rel="stylesheet" />
      </head>
      <body>
        <LandingExperience />
        <ScrollProgress />
        <SmoothScroll>
          <Navbar />
          <main className="main-content">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <ContactModal />
      </body>
    </html>
  );
}
