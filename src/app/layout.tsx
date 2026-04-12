import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import { Metadata } from "next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Lirox Intelligence | Technical Engineering Foundation for AI",
    template: "%s | Lirox Intelligence"
  },
  description: "Lirox Intelligence provides institutional-grade neural infrastructure for specialized AI orchestration and high-throughput data synthesis.",
  keywords: ["AI Infrastructure", "Neural Orchestration", "Deep Learning Scale", "Enterprise AI", "Foundry Systems", "Technical Intelligence Layer"],
  authors: [{ name: "Lirox Engineering" }],
  creator: "Lirox Foundry",
  publisher: "Lirox Intelligence",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lirox.ai",
    siteName: "Lirox Intelligence",
    title: "Lirox | The Architecture of Intelligence",
    description: "Scale specialized AI systems with institutional-grade neural infrastructure.",
    images: [
      {
        url: "https://lirox.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lirox Intelligence Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lirox Intelligence",
    description: "Engineering the foundation for specialized AI systems.",
    images: ["https://lirox.ai/og-image.png"],
    creator: "@lirox_intel",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Lirox Intelligence",
              "url": "https://lirox.ai",
              "logo": "https://lirox.ai/logo.png",
              "description": "Institutional-grade neural infrastructure for AI orchestration.",
              "sameAs": [
                "https://twitter.com/lirox_intel",
                "https://linkedin.com/company/lirox"
              ]
            })
          }}
        />
        <Preloader />
        {children}
      </body>
    </html>
  );
}
