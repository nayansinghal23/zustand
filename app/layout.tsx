import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Zustand Demo",
  description: "A simple demo app to showcase Zustand state management library.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
