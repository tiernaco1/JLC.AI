import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "JLC.AI — Junior & Leaving Cert Maths Worksheets",
  description:
    "Generate custom maths worksheets for the Irish Junior Certificate and Leaving Certificate. Powered by AI, aligned with the SEC syllabus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        {/* Navbar */}
        <nav className="print:hidden border-b border-gray-200 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-emerald-600">JLC</span>
              <span className="text-xl font-bold text-gray-900">.AI</span>
            </Link>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="hidden sm:inline">
                Maths Worksheet Generator
              </span>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>

        {/* Footer */}
        <footer className="print:hidden border-t border-gray-200 bg-white py-6">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-400">
            JLC.AI &mdash; Built for Irish students, teachers &amp; tutors.
          </div>
        </footer>
      </body>
    </html>
  );
}
