import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dr. Koppula China Busi | Academic Portfolio",
  description: "Professor in the Department of Computer Science and Engineering at Tirumala Engineering College. Research interests in AI, Machine Learning, Big Data, Cloud Computing, Feature Extraction, and Compiler Design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${caveat.variable}`}>
      <body className="antialiased bg-primary text-accent selection:bg-accent selection:text-primary">
        <SmoothScroll>
          <main className="min-h-screen flex flex-col">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
