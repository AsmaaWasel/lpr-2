import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMARTGATE",
  description: "LPR Gate System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#050a18] text-white">{children}</body>
    </html>
  );
}
