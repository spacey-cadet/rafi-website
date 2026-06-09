import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Rafi",
  description:
    "Rafi is an AI-powered mental wellbeing platform for Kenyan universities. Immediate emotional support, early risk detection, and seamless counselor escalation.",
  keywords: [
    "mental health",
    "university",
    "Kenya",
    "JKUAT",
    "AI counseling",
    "student wellbeing",
    "Rafi",
  ],
  icons: {
    icon: "/rafi-logo.svg",
    shortcut: "/rafi-logo.svg",
    apple: "/rafi-logo.svg",
  },
  openGraph: {
    title: "Rafi — 24/7 Mental Health Support for University Students",
    description:
      "AI-powered mental wellbeing platform for Kenyan universities. Immediate support, early risk detection, seamless counselor escalation.",
    type: "website",
    locale: "en_KE",
    images: [
      {
        url: "/rafi-logo.svg",
        width: 1200,
        height: 630,
        alt: "Rafi Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
