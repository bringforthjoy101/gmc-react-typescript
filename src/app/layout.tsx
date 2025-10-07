/**
 * Root Layout Component
 *
 * This is the main layout wrapper for the entire application.
 * It includes global fonts, metadata, and common components like Header and Footer.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Configure Google Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Metadata configuration for SEO
 * This provides default metadata for all pages in the application.
 */
export const metadata: Metadata = {
  title: "Portfolio | Your Name",
  description: "Professional portfolio showcasing web development projects, skills, and experience in React, Next.js, and TypeScript.",
  keywords: ["portfolio", "web development", "React", "Next.js", "TypeScript"],
};

/**
 * Root Layout Component
 *
 * Wraps all pages with consistent layout structure including:
 * - HTML document structure
 * - Font configuration
 * - Header navigation
 * - Main content area
 * - Footer
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components/pages to render
 * @returns {React.JSX.Element} The root layout structure
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        {/* Navigation Header - appears on all pages */}
        <Header />

        {/* Main content area - pages are rendered here */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer - appears on all pages */}
        <Footer />
      </body>
    </html>
  );
}
