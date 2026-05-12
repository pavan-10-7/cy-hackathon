import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LenisProvider } from "@/components/shared/lenis-provider";
import { GlobalBackground } from "@/components/shared/global-background";
import { BehaviorTracker } from "@/components/BehaviorTracker";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TrustShield AI - Continuous Behavioral Trust Intelligence",
  description: "AI-powered behavioral trust intelligence that continuously verifies user identity throughout an active session.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <GlobalBackground />
          <BehaviorTracker />
          <div className="relative flex min-h-screen flex-col">
            {children}
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}
