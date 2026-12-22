import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreepad Infotech | Enterprise Digital Engineering, AI & Cloud",
  description:
    "Shreepad Infotech partners with forward-looking organizations to engineer intelligent digital platforms, modernize cloud foundations, and deliver trusted enterprise outcomes.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,500;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
