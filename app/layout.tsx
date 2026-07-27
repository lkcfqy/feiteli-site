import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10284b",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const forwardedProto = requestHeaders.get("x-forwarded-proto");
  const protocol =
    forwardedProto ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: {
      default: "FEITELI | Commercial Free Weights & Gym Accessories",
      template: "%s | FEITELI",
    },
    description:
      "Configurable dumbbells, weight plates, kettlebells, fixed barbells, benches, storage and Olympic bars from Ningjin, China.",
    keywords: [
      "commercial dumbbells supplier",
      "weight plates manufacturer China",
      "gym accessories OEM",
      "Ningjin fitness equipment",
      "private label dumbbells",
      "FEITELI",
    ],
    authors: [{ name: "FEITELI" }],
    creator: "FEITELI",
    icons: {
      icon: "/favicon.png",
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      siteName: "FEITELI",
      title: "FEITELI | Built for the Free-Weight Floor",
      description:
        "Commercial free weights and gym accessories for distributors, project buyers and private-label programmes.",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1200,
          height: 630,
          alt: "FEITELI commercial free weights and gym accessories",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "FEITELI | Built for the Free-Weight Floor",
      description:
        "Commercial free weights and gym accessories with OEM and export support.",
      images: [`${origin}/og.png`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
