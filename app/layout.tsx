import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reckon & Reckon Plumbing | LA's Trusted Family Plumber Since the 1920s",
  description:
    "4th-generation family plumbing in Los Angeles. Emergency 24/7 service, no extra charge. 4.8 stars, 148+ reviews. Call 877-IRECKON.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#FFF8F0] text-[#0F2549] antialiased">{children}</body>
    </html>
  );
}
