import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pak Solar Supply | Solar Systems, Batteries and Inverters",
  description:
    "Responsive solar products and installation website for Pakistani clients selling panels, inverters, batteries, acid water and complete solar systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
