import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zorvyn — Finance Dashboard",
  description: "Track and understand your financial activity with a clean, interactive finance dashboard. View balances, explore transactions, and discover spending insights.",
  keywords: ["finance", "dashboard", "transactions", "budgeting", "analytics"],
  icons: {
    icon: "https://companyasset.blob.core.windows.net/assets/zorvynlogolight.png",
    apple: "https://companyasset.blob.core.windows.net/assets/zorvynlogolight.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
