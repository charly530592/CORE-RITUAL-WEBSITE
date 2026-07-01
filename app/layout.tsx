import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Core Ritual | The Wellness Passport of Tulum",
  description:
    "A luxury wellness concierge platform for private Lagree, recovery, nutrition, longevity, and curated partner experiences in Tulum."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
