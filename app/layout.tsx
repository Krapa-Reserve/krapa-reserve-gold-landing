import type { Metadata } from "next";
import "./globals.css";

const title = "Krapa Gold | Own real gold, digitally";
const description = "Krapa Gold is a digital asset backed by physical gold.";
const url = "https://krapa.gold/";
const shareImage = {
  url: new URL("/krapa/share-card.png", url).href,
  width: 1200,
  height: 630,
  alt: "White Krapa Gold logo on charcoal above a short gold rule",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName: "Krapa Gold",
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
