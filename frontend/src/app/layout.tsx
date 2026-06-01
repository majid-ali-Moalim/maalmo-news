import type { Metadata } from "next";
import { Inter, Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsTicker from "@/components/layout/NewsTicker";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Maalmo - Professional News Agency",
  description: "Leading digital news frontier in Somalia and beyond.",
};

const breakingNews = [
  "Major breakthrough in Somali tech sector announced today.",
  "Global markets showing steady growth in Q4.",
  "New educational initiatives launched across Mogadishu.",
  "Upcoming election coverage: What you need to know.",
  "Maalmo Opinion: The future of renewable energy in East Africa."
];

import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${outfit.variable}`}>
      <body className="font-inter antialiased selection:bg-news-accent selection:text-white">
        <AuthProvider>
          <LanguageProvider>
            <NewsTicker news={breakingNews} />
            <Navbar />
            <main className="min-h-screen bg-gray-50">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
