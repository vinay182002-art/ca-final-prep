import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // ✅ make sure this exists
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "CA Final Smart Prep",
  description: "Smart, structured preparation for CA Final students",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <AuthProvider>
          <ThemeProvider>
            <Navbar />
            <PageTransition>
            <main>{children}</main>
            </PageTransition>
            <Footer />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
