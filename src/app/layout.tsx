import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

import { SmoothScrollProvider } from "@/components/effects/SmoothScrollProvider";
import { CursorShadow } from "@/components/effects/CursorShadow";
import { NoiseOverlay } from "@/components/effects/NoiseOverlay";
import { ScrollProgressBar } from "@/components/effects/ScrollProgressBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coi-demo.local"),
  title: {
    default: "CO+I — Powering the world's cloud",
    template: "%s · CO+I",
  },
  description:
    "Cloud Operations + Innovation designs, builds, and runs the global infrastructure behind Microsoft's cloud — at planetary scale, with sustainability at the core. Unofficial demo site.",
  applicationName: "CO+I",
  keywords: [
    "Microsoft",
    "CO+I",
    "Cloud Operations and Innovation",
    "Datacenters",
    "Azure",
    "Sustainability",
    "Hyperscale",
  ],
  openGraph: {
    title: "CO+I — Powering the world's cloud",
    description:
      "Cloud Operations + Innovation builds and runs the infrastructure powering the cloud.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CO+I — Powering the world's cloud",
    description:
      "Cloud Operations + Innovation builds and runs the infrastructure powering the cloud.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-canvas text-ink">
        <SmoothScrollProvider>
          <NoiseOverlay />
          <ScrollProgressBar />
          <CursorShadow />
          <SiteHeader />
          <main className="relative flex-1">{children}</main>
          <SiteFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
