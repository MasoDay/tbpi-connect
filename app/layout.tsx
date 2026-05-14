import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TBPI Connect - Community for Traumatic Brachial Plexus Injury Survivors",
  description: "Connect with other TBPI survivors, access resources, and find peer support",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="border-b border-gray-200 bg-white">
          <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              TBPI Connect
            </Link>
            <div className="flex gap-6">
              <Link href="/directory" className="hover:text-blue-600">
                Directory
              </Link>
              <Link href="/resources" className="hover:text-blue-600">
                Resources
              </Link>
              <Link href="/auth/login" className="hover:text-blue-600">
                Sign In
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
