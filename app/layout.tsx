import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const basePath = "/Circular-Economy-Directory";

export const metadata: Metadata = {
  title: "Circular Economy Directory - Sustainable Disposal Guide",
  description:
    "Find sustainable disposal options for E-Waste, Textiles, Furniture, and Plastics & Paper in Lucknow.",
  generator: "v0.app",
  manifest: `${basePath}/manifest.json`,
  icons: {
    icon: [{ url: `${basePath}/next.svg`, type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
