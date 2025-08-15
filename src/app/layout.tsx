import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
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
  title: "BebaFleet | Kenya’s Premier Taxi & Delivery Service",
  description:
    "BebaFleet is Kenya’s ultimate transport and delivery solution — fast, affordable, and built for modern hustle. Ride smart. Deliver fast.",
  keywords: [
    "bebafleet",
    "taxi kenya",
    "delivery service nairobi",
    "corporate transport kenya",
    "book ride kenya",
    "ride sharing kenya",
  ],
  metadataBase: new URL("https://www.bebafleet.com"),
  openGraph: {
    title: "BebaFleet",
    description:
      "Modern, fast, and reliable taxi and delivery service in Kenya. Book rides or send packages easily with BebaFleet.",
    url: "https://www.bebafleet.com",
    siteName: "BebaFleet",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: "BebaFleet",
    description:
      "Get moving. Get delivering. Get BebaFleet — Kenya’s fastest and most reliable transport platform.",
    site: "@bebafleet",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
