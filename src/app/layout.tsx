import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `${STORE_CONFIG.name} | Mobile Repair, Phone Unlock & Accessories in Bangladesh`,
  description:
    `${STORE_CONFIG.tagline}. Mobile repair, phone unlock, and accessories at Goalkhali Bus Stand, Khalishpur, Khulna. Contact ${STORE_CONFIG.phone}.`,
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    title: `${STORE_CONFIG.name} | Mobile Repair, Phone Unlock & Accessories`,
    description:
      `${STORE_CONFIG.tagline} — Mobile Repair, Phone Unlock & Accessories in Khulna, Bangladesh.`,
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
