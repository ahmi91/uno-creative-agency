import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { brand } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${brand.fullName} — ${brand.tagline}`,
  description: brand.description,
  openGraph: {
    title: brand.fullName,
    description: brand.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
