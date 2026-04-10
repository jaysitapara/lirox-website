import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Lirox - AI Powered Insights & Tool Recommendations",
  description: "Accelerate your workflow with Lirox AI. Get actionable insights and the best tool recommendations for your business questions.",
  keywords: ["AI", "SaaS", "Insights", "Automation", "Workflow", "Business AI"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <Preloader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
