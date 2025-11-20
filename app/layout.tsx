import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/ui/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Axiom Trade",
  description: "Token discovery table",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0B0E11] text-white`}
      >
        {/* Global Header */}
        <Header />

        {/* FIXED — This wrapper MUST be relative and full-height */}
        <div className="min-h-screen relative overflow-visible">
          {children}
        </div>
      </body>
    </html>
  );
}
