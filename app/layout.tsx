import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "DMA Solutions – ERP médical modulaire 360°",
    template: "%s – DMA Solutions",
  },
  description: site.description,
  alternates: { canonical: site.routes.solution },
  openGraph: {
    title: "DMA Solutions – ERP médical modulaire 360°",
    description: site.description,
    type: "website",
    url: site.routes.solution,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontSans.variable}>
      <body className="font-sans">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
