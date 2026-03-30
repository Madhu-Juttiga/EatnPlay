import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eat N Play | Premium Dining & Entertainment Experience",
  description:
    "A cinematic one-page scrollytelling experience for Eat N Play in Rajahmundry."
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
