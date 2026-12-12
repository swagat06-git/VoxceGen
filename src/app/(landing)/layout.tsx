import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "VoxceGen Gnani.ai — Voice Screening & Interview Platform",
  description:
    "Automated multilingual voice interviews and candidate evaluation powered by Gnani.ai.",
  openGraph: {
    title: "VoxceGen Gnani.ai",
    description: "Automated multilingual voice interviews powered by Gnani.ai",
    siteName: "VoxceGen Gnani.ai",
    images: [
      {
        url: "/Loading-Time.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/browser-client-icon.ico" />
      </head>
      <body className={`${inter.className} antialiased bg-white text-slate-900`}>{children}</body>
    </html>
  );
}
