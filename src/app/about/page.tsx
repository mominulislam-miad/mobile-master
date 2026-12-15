import type { Metadata } from "next";
import Link from "next/link";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `About | ${STORE_CONFIG.name}`,
  description: `${STORE_CONFIG.name} provides mobile repair, phone unlocking, and accessories in Khalishpur, Khulna.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">About the Shop</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">{STORE_CONFIG.name}</h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">{STORE_CONFIG.tagline}</p>
      </div>
      <div className="space-y-6 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:p-8">
        <p><strong className="text-[var(--text-primary)]">Owned by {STORE_CONFIG.owner}.</strong> {STORE_CONFIG.name} is a local mobile service and accessories shop at {STORE_CONFIG.address}. The shop brings mobile repair, phone unlocking support, and everyday phone accessories together in one place.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {[{title:"Mobile Repair",text:"Display, battery, charging port, and motherboard/IC repair. Complex faults are quoted after inspection."},{title:"Phone Unlock",text:"Country, FRP, and network unlock service requests. Eligibility and device status are checked before confirmation."},{title:"Accessories",text:"Chargers, cables, protective cases, screen protection, and audio accessories with compatibility checked before purchase."}].map((item)=>(
            <div key={item.title} className="rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-4"><h2 className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</h2><p className="mt-1 text-xs">{item.text}</p></div>
          ))}
        </div>
        <p>For service availability, pricing, and turnaround, contact the shop before visiting. Final repair and unlock quotes depend on the device model and its condition.</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/repair" className="rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]">Repair & Unlock Services</Link>
          <Link href="/shop" className="rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)]">Browse Accessories</Link>
        </div>
      </div>
    </div>
  );
}
