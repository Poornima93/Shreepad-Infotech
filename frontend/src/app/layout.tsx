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
      <body>{children}</body>
    </html>
  );
}
