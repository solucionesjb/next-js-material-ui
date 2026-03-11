import * as React from 'react'

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ColorModeProvider } from "@/context/ColorContext";
import { BaseLayout } from "@/layouts/BaseLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const metadata: Metadata = {
  title: "Next.js 16 + MUI 5 + TypeScript Starter",
  description: "A starter template for Next.js 16 with Material-UI 5 and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ColorModeProvider>
          <BaseLayout>
            {children}
          </BaseLayout>
        </ColorModeProvider>
      </body>
    </html>
  );
}
