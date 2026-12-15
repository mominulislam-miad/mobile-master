import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `Contact & Shop Location | ${STORE_CONFIG.name}`,
  description: `Shop address, phone, WhatsApp, and support hours for ${STORE_CONFIG.name}.`,
  openGraph: {
    title: `Contact & Shop Location | ${STORE_CONFIG.name}`,
    description: `Reach our mobile repair desk and accessories support team.`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Support & Drop-Off Desk
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Contact Us
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {STORE_CONFIG.tagline}. Owned by {STORE_CONFIG.owner}. Visit our Khulna shop for mobile repair, phone unlock, and accessories, or contact us before coming in.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Shop Address</span>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {STORE_CONFIG.address}
          </p>
        </div>

        <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>Service & Support Hours</span>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {STORE_CONFIG.hours}
          </p>
        </div>

        <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Phone</span>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            <a href={`tel:${STORE_CONFIG.phoneHref}`} className="hover:text-[var(--accent)]">{STORE_CONFIG.phone}</a>
          </p>
        </div>

        <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            <a href={STORE_CONFIG.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">{STORE_CONFIG.whatsapp}</a>
          </p>
        </div>

        <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 sm:col-span-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email Support</span>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            <a href={`mailto:${STORE_CONFIG.email}`} className="hover:text-[var(--accent)]">{STORE_CONFIG.email}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
