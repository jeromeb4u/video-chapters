import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VideoChapters — AI-Powered Chapter Generator for YouTube",
  description:
    "Transform video transcripts into timestamped chapters with AI. Paste a YouTube URL or transcript, get SEO-optimized chapters that keep viewers watching.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-text antialiased`}>
        {children}
      </body>
    </html>
  );
}