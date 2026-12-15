import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { NAV_LINKS, POLICY_LINKS, STORE_CONFIG } from "@/config/store";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-crisp)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Store Info */}
          <div className="space-y-3">
            <h2 className="text-base font-semibold tracking-tight">{STORE_CONFIG.name}</h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {STORE_CONFIG.tagline}. Upfront diagnostics, repair status tracking, and tested accessories with Cash on Delivery.
            </p>
          </div>

          {/* Shop & Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Shop & Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" aria-hidden="true" />
                <span>{STORE_CONFIG.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" aria-hidden="true" />
                <a href={`tel:${STORE_CONFIG.phoneHref}`} className="hover:text-[var(--accent)]">Phone: {STORE_CONFIG.phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" aria-hidden="true" />
                <a href={STORE_CONFIG.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">WhatsApp: {STORE_CONFIG.whatsapp}</a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" aria-hidden="true" />
                <span>{STORE_CONFIG.hours}</span>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Services & Shop
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/about"
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Policies
            </h3>
            <ul className="space-y-2 text-sm">
              {POLICY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-crisp)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>{STORE_CONFIG.name} • Owner: {STORE_CONFIG.owner} — Currency: {STORE_CONFIG.currency} ({STORE_CONFIG.currencySymbol})</p>
          <p>Guest Checkout • Cash on Delivery (COD) across Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
