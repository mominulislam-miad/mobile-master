import Link from "next/link";
import { POLICY_LINKS } from "@/config/store";

interface PolicyLayoutProps {
  eyebrow: string;
  title: string;
  updatedNote?: string;
  children: React.ReactNode;
}

export function PolicyLayout({
  eyebrow,
  title,
  updatedNote = "Contact MOBILE MASTER to confirm current service terms before booking or purchase.",
  children,
}: PolicyLayoutProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {eyebrow}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          {title}
        </h1>
        <p className="mt-2 text-xs text-[var(--text-secondary)]">{updatedNote}</p>
      </div>

      <article className="space-y-6 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:p-8">
        {children}
      </article>

      <nav
        aria-label="Store policies"
        className="mt-8 flex flex-wrap gap-2 border-t border-[var(--border-crisp)] pt-6"
      >
        {POLICY_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
