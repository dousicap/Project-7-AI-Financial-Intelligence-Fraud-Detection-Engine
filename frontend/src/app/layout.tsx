import React from "react";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata = {
  title: "FinShield AI — Real-Time Fraud Detection Engine",
  description:
    "AI Financial Intelligence & Fraud Detection Platform. Detect fraud in <200ms with ML ensembles, behavioral analytics, and real-time rules. Built for banks, fintechs, and payment gateways.",
  keywords: ["fraud detection", "AI", "machine learning", "financial intelligence", "risk scoring", "AML"],
  openGraph: {
    title: "FinShield AI — Real-Time Fraud Detection Engine",
    description: "Stop fraud before it costs you millions. Sub-200ms ML detection with 92%+ AUC-ROC accuracy.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#020817] text-slate-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
