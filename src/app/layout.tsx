import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `${STORE_CONFIG.name} | Mobile Repair & Accessories in Bangladesh`,
  description:
    "Reliable smartphone repair services with live ticket tracking and compatible mobile accessories with Cash on Delivery across Bangladesh.",
  openGraph: {
    title: `${STORE_CONFIG.name} | Mobile Repair & Accessories`,
    description:
      "Upfront repair estimates, live repair tracking, and compatible mobile accessories with Cash on Delivery in Bangladesh.",
    type: "website",
    locale: "en_BD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
