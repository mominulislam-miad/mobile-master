"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/components/cart/CartProvider";
import { NAV_LINKS, STORE_CONFIG } from "@/config/store";

export function Navbar() {
  const { totalCount } = useCart();
  const cartCount = totalCount;
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-crisp)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${STORE_CONFIG.name} home`}
          className="flex items-center gap-2.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
        >
          <Image src="/logo.png" alt={`${STORE_CONFIG.name} logo`} width={48} height={48} priority className="h-11 w-11 object-contain" />
          <span className="min-w-0">
            <span className="block text-sm font-bold tracking-tight sm:text-base">{STORE_CONFIG.name}</span>
            <span className="block text-[10px] text-[var(--text-secondary)] sm:text-xs">{STORE_CONFIG.tagline}</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions: Cart + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--bg-page)] px-1.5 text-xs font-semibold text-[var(--text-primary)]">
              {cartCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[var(--border-crisp)] bg-[var(--bg-surface)] md:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col px-4 py-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[var(--border-crisp)] py-3 text-base font-medium text-[var(--text-primary)] last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 pt-2">
              <Link
                href="/repair"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Mobile Repair & Unlock
              </Link>
              <Link
                href="/shop"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)]"
              >
                Browse Accessories
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
