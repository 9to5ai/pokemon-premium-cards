import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "Premium Pokémon Vault",
    template: "%s | Premium Pokémon Vault",
  },
  description:
    "A beautiful, interactive collector dashboard tracking the most premium Pokémon cards on earth.",
  openGraph: {
    title: "Premium Pokémon Vault",
    description:
      "Track trophy cards, grails, and blue-chip Pokémon collectibles in a premium interactive vault.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Pokémon Vault",
    description:
      "An elegant interactive tracker for the most premium Pokémon cards on earth.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full bg-[#04050a] text-zinc-100">{children}</body>
    </html>
  );
}
