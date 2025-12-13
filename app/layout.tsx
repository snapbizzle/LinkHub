import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Linktree",
  description: "Custom link page",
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
