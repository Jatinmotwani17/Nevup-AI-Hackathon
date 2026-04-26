import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NevUp Trader Dashboard",
  description: "Track 3 behavioral dashboard frontend for NevUp AI Hackathon 2026",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
