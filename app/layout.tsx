import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title:
    "Maskura | Premium Fitness Equipment, Wellness Devices & Smart Gadgets",
  description:
    "Elevate your daily recovery and home experience with Maskura. Discover high-efficacy massage guns, gym gear, wellness devices, and advanced electronics. Enjoy free UK shipping & 24/7 support.",
  metadataBase: new URL("https://maskura-prototype.vercel.app"),
  openGraph: {
    title: "Maskura | Premium Fitness Equipment & Wellness Devices",
    description:
      "Elevate your daily recovery and home experience with Maskura. Discover high-efficacy massage guns, gym gear, and advanced electronics.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-900 selection:bg-red-500 selection:text-white">
        <CartProvider>
          {/* Main sticky navigation wrapper */}
          <Header />

          {/* Main Content Viewport */}
          <main className="flex-1 flex flex-col">{children}</main>

          {/* Comprehensive Footer details */}
          <Footer />

          {/* Global portal sliders */}
          <CartDrawer />
          <QuickViewModal />
        </CartProvider>
      </body>
    </html>
  );
}
