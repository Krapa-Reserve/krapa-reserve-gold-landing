import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krapa Gold · Homepage review",
  description: "Krapa Gold is a digital asset backed by physical gold.",
  robots: { index: false, follow: false },
  icons: { icon: "/krapa/logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
