import Link from "next/link";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Droplets,
  Package,
  Search,
  ShieldCheck,
  Smartphone,
  Wrench,
} from "lucide-react";
import { STORE_CONFIG } from "@/config/store";

/**
 * Demo/Mock accessory items for Step 3 UI scaffold only.
 * Prices and stock are placeholders until connected to Supabase catalog.
 */
const DEMO_ACCESSORIES = [
  {
    id: "acc-demo-1",
    title: "20W USB-C PD Fast Wall Adapter",
    category: "Chargers",
    compatibility: "iPhone 15 / 14 / USB-C Android",
    priceBdt: 1450,
    inStock: true,
  },
  {
    id: "acc-demo-2",
    title: "MagSafe Matte Protective Case",
    category: "Cases",
    compatibility: "iPhone 15 Pro",
    priceBdt: 1150,
    inStock: true,
  },
  {
    id: "acc-demo-3",
    title: "100W Braided USB-C to USB-C Cable (1.5m)",
    category: "Cables",
    compatibility: "USB-C Phones & Tablets",
    priceBdt: 650,
    inStock: true,
  },
  {
    id: "acc-demo-4",
    title: "10,000mAh Slim PD Power Bank",
    category: "Power Banks",
    compatibility: "Universal (USB-C + USB-A)",
    priceBdt: 2450,
    inStock: false,
  },
] as const;

const REPAIR_ISSUES = [
  { label: "Display / Screen", icon: Smartphone, note: "Cracked glass, touch, or lines" },
  { label: "Battery", icon: BatteryCharging, note: "Fast drain or swollen battery" },
  { label: "Charging Port", icon: Wrench, note: "Loose port or slow charging" },
  { label: "Motherboard / IC", icon: Cpu, note: "Quote after diagnosis" },
  { label: "Water Damage", icon: Droplets, note: "Ultrasonic cleaning & check" },
] as const;

const COMPATIBILITY_PILLS = [
  "All Accessories",
  "iPhone",
  "Samsung",
  "USB-C",
  "MagSafe",
  "Universal",
] as const;

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Section: Dual-Focus (Repair Booking + Shop Accessories) */}
      <section className="border-b border-[var(--border-crisp)] bg-[var(--bg-surface)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Bangladesh • Currency: {STORE_CONFIG.currency} ({STORE_CONFIG.currencySymbol}) • Guest Checkout & COD
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Reliable Mobile Repair & Tested Accessories
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Check upfront repair estimates, track your phone repair step by step, and order device-compatible accessories with Cash on Delivery across Bangladesh.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/repair"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Book a Repair
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)]"
              >
                Shop Accessories
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[var(--accent)] hover:underline"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                Track Repair / Order
              </Link>
            </div>
          </div>

          {/* Dual Entry Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--text-primary)]">Mobile Repair Desk</span>
                <Wrench className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Display, Battery, Charging Port, Motherboard/IC, and Water Damage diagnostics.
              </p>
            </div>
            <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--text-primary)]">Accessories Store</span>
                <Package className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Cases, Chargers, Cables, Power Banks, Audio & Screen Protectors matched to your device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Repair Estimator / Booking Entry */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-[20px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-crisp)] pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                Quick Repair Estimate
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Select your device and issue to view estimated turnaround and pricing in {STORE_CONFIG.currencySymbol}.
              </p>
            </div>
            <Link
              href="/repair"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              Open full estimator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {REPAIR_ISSUES.map((issue) => {
              const Icon = issue.icon;
              return (
                <Link
                  key={issue.label}
                  href="/repair"
                  className="flex flex-col justify-between rounded-[14px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-4 transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-surface)]"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{issue.label}</span>
                  </div>
                  <p className="mt-2 text-xs text-[var(--text-secondary)]">{issue.note}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Brand / Compatibility Filter + Featured Accessories Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Featured Accessories
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Demo placeholder items — exact stock and pricing in {STORE_CONFIG.currencySymbol} will sync from catalog.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            View all accessories
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Compatibility Filter Pills (scaffold) */}
        <div className="mt-5 flex flex-wrap gap-2" role="region" aria-label="Compatibility filters">
          {COMPATIBILITY_PILLS.map((pill, idx) => (
            <Link
              key={pill}
              href="/shop"
              className={
                idx === 0
                  ? "rounded-full border border-[var(--text-primary)] bg-[var(--text-primary)] px-3.5 py-1.5 text-xs font-medium text-white"
                  : "rounded-full border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
              }
            >
              {pill}
            </Link>
          ))}
        </div>

        {/* Clean 4-column Accessory Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_ACCESSORIES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                {/* Neutral 4:3 Image Placeholder */}
                <div className="flex aspect-[4/3] items-center justify-center rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] text-xs font-medium text-[var(--text-secondary)]">
                  {item.category} Image (Demo)
                </div>

                <h3 className="mt-3.5 text-base font-semibold leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  Fits: {item.compatibility}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-crisp)] pt-3">
                <div>
                  <p className="tabular-nums text-base font-semibold text-[var(--text-primary)]">
                    {STORE_CONFIG.currencySymbol} {item.priceBdt.toLocaleString("en-BD")}
                  </p>
                  <p
                    className={
                      item.inStock
                        ? "text-xs font-medium text-[var(--status-success-text)]"
                        : "text-xs font-medium text-[var(--text-secondary)]"
                    }
                  >
                    {item.inStock ? "In Stock" : "Out of Stock"}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!item.inStock}
                  className="rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {item.inStock ? "Add to Cart" : "Unavailable"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Store Trust Bar (Single Intentional Dark Section) */}
      <section className="border-t border-[var(--dark-border)] bg-[var(--dark-bg)] text-[var(--dark-text-primary)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">
              Repair Lab & Store Standards
            </h2>
            <p className="mt-2 text-sm text-[var(--dark-text-secondary)]">
              Practical, transparent service standards for walk-in repairs and nationwide accessory orders.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[16px] border border-[var(--dark-border)] bg-[var(--dark-surface)] p-5">
              <ShieldCheck className="h-5 w-5 text-[var(--dark-text-primary)]" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-semibold">Service Warranty</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--dark-text-secondary)]">
                {STORE_CONFIG.repairWarrantyDays} days warranty on replaced parts (terms apply).
              </p>
            </div>

            <div className="rounded-[16px] border border-[var(--dark-border)] bg-[var(--dark-surface)] p-5">
              <CheckCircle2 className="h-5 w-5 text-[var(--dark-text-primary)]" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-semibold">Upfront Diagnosis</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--dark-text-secondary)]">
                Final repair quote in BDT ({STORE_CONFIG.currencySymbol}) is confirmed before board-level work begins.
              </p>
            </div>

            <div className="rounded-[16px] border border-[var(--dark-border)] bg-[var(--dark-surface)] p-5">
              <Package className="h-5 w-5 text-[var(--dark-text-primary)]" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-semibold">Tested Accessories</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--dark-text-secondary)]">
                Clear device compatibility tags and Cash on Delivery (COD) across Bangladesh.
              </p>
            </div>

            <div className="rounded-[16px] border border-[var(--dark-border)] bg-[var(--dark-surface)] p-5">
              <Wrench className="h-5 w-5 text-[var(--dark-text-primary)]" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-semibold">Physical Service Desk</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--dark-text-secondary)]">
                {STORE_CONFIG.address}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
