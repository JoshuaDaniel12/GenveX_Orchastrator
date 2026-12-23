import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "GENVEX — Turning Industrial Waste Into Valuable Resources",
  description:
    "Monitor, simulate, and optimize industrial waste conversion into valuable products. Real-time IoT data, 3D digital twins, and AI-powered recommendations for CO₂, Steel, Energy, and Aluminum industries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#080D0D" />
      </head>
      <body>{children}</body>
    </html>
  );
}
