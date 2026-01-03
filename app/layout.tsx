import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";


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
    <html lang="en">
      <body className="text-gray-900 dark:text-gray-100">
        <AuthProvider>
          <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
