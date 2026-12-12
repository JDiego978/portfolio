import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Juan Diego Valverde — Software Developer",
  description:
    "I build custom software, automations and AI agents for businesses. Systems Engineering student at Universidad Icesi in Cali, Colombia. Open to part-time remote work.",
  openGraph: {
    title: "Juan Diego Valverde — Software Developer",
    description: "Custom software, automations and AI agents for businesses.",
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
