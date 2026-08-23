import type { Metadata } from "next";
import { Oxanium } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const oxanium = Oxanium({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Krapa Reserve Gold - Pure Value, Pure Trust.",
  description: "A digital asset backed by physical gold, offering secure, transparent, and convenient access to gold for individuals and institutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full dark"
    >
      <body className={cn("min-h-full flex flex-col", oxanium.className)}>
        {children}
      </body>
    </html>
  );
}
