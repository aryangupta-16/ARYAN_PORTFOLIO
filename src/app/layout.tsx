import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aryan Gupta - Software Development Engineer",
  description: "Full-stack software developer specializing in React, Node.js, and modern web technologies. Currently working at Air India Limited.",
  keywords: ["software developer", "full-stack", "react", "node.js", "next.js", "portfolio"],
  authors: [{ name: "Aryan Gupta" }],
  creator: "Aryan Gupta",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
