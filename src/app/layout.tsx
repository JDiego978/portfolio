import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Juan Diego Valverde — Software Developer",
  description:
    "Software developer from Cali, Colombia. Building SaaS products with Next.js, Python, Java. Open to remote opportunities.",
  openGraph: {
    title: "Juan Diego Valverde — Software Developer",
    description: "Building real products that solve real problems.",
    url: "https://juandiegovalverde.vercel.app",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
