"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  Smartphone,
  Wrench,
} from "lucide-react";
import { STORE_CONFIG } from "@/config/store";
import type {
  RepairBookingConfirmation,
  RepairIssueType,
  RepairService,
} from "@/types/store";

interface RepairEstimatorClientProps {
  services: RepairService[];
  isDemoMode: boolean;
}

const ALL_ISSUES: RepairIssueType[] = [
  "Display",
  "Battery",
  "Charging Port",
  "Motherboard/IC",
  "Water Damage",
  "Other",
];

export function RepairEstimatorClient({
  services,
  isDemoMode,
}: RepairEstimatorClientProps) {
  const brands = useMemo(() => {
    return Array.from(new Set(services.map((s) => s.deviceBrand))).sort();
  }, [services]);

  const [selectedBrand, setSelectedBrand] = useState<string>(brands[0] ?? "");

  const modelsForBrand = useMemo(() => {
    return Array.from(
      new Set(
        services
          .filter((s) => s.deviceBrand === selectedBrand)
          .map((s) => s.deviceModel)
      )
    );
  }, [services, selectedBrand]);

  const [selectedModel, setSelectedModel] = useState<string>(
    modelsForBrand[0] ?? ""
  );

  const [selectedIssue, setSelectedIssue] = useState<RepairIssueType>("Display");
  const isUnlockService = selectedBrand === "Phone Unlock";
  const issuesForBrand = useMemo(() => {
    const available = Array.from(new Set(services.filter((service) => service.deviceBrand === selectedBrand).map((service) => service.issueType)));
    return available.length > 0 ? available : ALL_ISSUES;
  }, [services, selectedBrand]);

  // Booking form state
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [issueNotes, setIssueNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] =
    useState<RepairBookingConfirmation | null>(null);

  const handleBrandChange = (brand: string) => {
    setSelectedBrand(brand);
    const nextModels = Array.from(
      new Set(
        services.filter((s) => s.deviceBrand === brand).map((s) => s.deviceModel)
      )
    );
    setSelectedModel(nextModels[0] ?? "");
    const nextIssue = services.find((service) => service.deviceBrand === brand)?.issueType;
    if (nextIssue) setSelectedIssue(nextIssue);
  };

  const matchedEstimate = useMemo(() => {
    return (
      services.find(
        (s) =>
          s.deviceBrand === selectedBrand &&
          s.deviceModel === selectedModel &&
          s.issueType === selectedIssue
      ) ?? null
    );
  }, [services, selectedBrand, selectedModel, selectedIssue]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/repair-bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          deviceBrand: selectedBrand,
          deviceModel: selectedModel,
          issueType: selectedIssue,
          issueNotes,
        }),
      });

      const data = (await response.json()) as
        | RepairBookingConfirmation
        | { error?: string };

      if (!response.ok) {
        setErrorMsg(
          "error" in data && data.error
            ? data.error
            : "Could not submit booking. Please check your details."
        );
        return;
      }

      setConfirmation(data as RepairBookingConfirmation);
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="rounded-[20px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[var(--status-success-text)]"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--status-success-text)]">
              Repair Request Received
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Ticket ID:{" "}
              <span className="tabular-nums">{confirmation.ticketNumber}</span>
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Keep this Ticket ID and your phone number to check repair progress.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 rounded-[14px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Device & Issue
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {confirmation.deviceBrand} {confirmation.deviceModel} —{" "}
              {confirmation.issueType}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Current Status
            </p>
            <span className="mt-1 inline-flex items-center rounded-full border border-[var(--status-neutral-border)] bg-[var(--status-neutral-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--status-neutral-text)]">
              Received
            </span>
          </div>
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Estimated Cost
            </p>
            <p className="tabular-nums mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {confirmation.estimatedPriceBdt !== null
                ? `${STORE_CONFIG.currencySymbol} ${confirmation.estimatedPriceBdt.toLocaleString("en-BD")}`
                : "Quote after diagnosis"}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Estimated Turnaround
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {confirmation.turnaroundTime}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-[14px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--text-secondary)]">
          <p className="font-medium text-[var(--text-primary)]">
            Drop-off Instructions
          </p>
          <p className="mt-1">
            Visit {STORE_CONFIG.address} during {STORE_CONFIG.hours} or contact{" "}
            <a href={STORE_CONFIG.whatsappUrl} target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:underline">WhatsApp {STORE_CONFIG.whatsapp}</a>.
          </p>
          {confirmation.isDemoMode && (
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              Note: Running in demo mode without live database connection.
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setCustomerName("");
              setPhone("");
              setIssueNotes("");
            }}
            className="rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)]"
          >
            Book Another Repair
          </button>
          <Link
            href="/track"
            className="rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            Go to Track Repair
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column: Step-by-Step Selector */}
      <div className="space-y-6 lg:col-span-7">
        {services.length === 0 && (
          <p className="rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-secondary)]">
            No active repair or unlock services are available right now. Please contact the shop directly.
          </p>
        )}
        {isDemoMode && (
          <div className="rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">
              Sample Pricing & Models:
            </span>{" "}
            These are starter estimates only. Confirm the final price and availability with the shop before booking.
          </div>
        )}

        {/* Step 1: Device Brand */}
        <section className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg-page)] text-xs font-semibold text-[var(--text-primary)]">
              1
            </span>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Select Device Brand
            </h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {brands.map((brand) => {
              const active = brand === selectedBrand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => handleBrandChange(brand)}
                  className={
                    active
                      ? "rounded-[10px] border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-2 text-sm font-medium text-white"
                      : "rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                  }
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Device Model */}
        <section className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg-page)] text-xs font-semibold text-[var(--text-primary)]">
              2
            </span>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Select Device Model
            </h2>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {modelsForBrand.map((model) => {
              const active = model === selectedModel;
              return (
                <button
                  key={model}
                  type="button"
                  onClick={() => setSelectedModel(model)}
                  className={
                    active
                      ? "flex items-center gap-2 rounded-[10px] border border-[var(--accent)] bg-[var(--status-info-bg)] px-4 py-2.5 text-left text-sm font-semibold text-[var(--status-info-text)]"
                      : "flex items-center gap-2 rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] px-4 py-2.5 text-left text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                  }
                >
                  <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{model}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 3: Repair Issue */}
        <section className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg-page)] text-xs font-semibold text-[var(--text-primary)]">
              3
            </span>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              {isUnlockService ? "Select Unlock Service" : "Select Repair Issue"}
            </h2>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {issuesForBrand.map((issue) => {
              const active = issue === selectedIssue;
              return (
                <button
                  key={issue}
                  type="button"
                  onClick={() => setSelectedIssue(issue)}
                  className={
                    active
                      ? "flex items-center gap-2 rounded-[10px] border border-[var(--accent)] bg-[var(--status-info-bg)] px-4 py-2.5 text-left text-sm font-semibold text-[var(--status-info-text)]"
                      : "flex items-center gap-2 rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] px-4 py-2.5 text-left text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                  }
                >
                  <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isUnlockService && issue === "Other" ? "Unlock service" : issue}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Right Column: Live Estimate + Booking Form */}
      <div className="space-y-6 lg:col-span-5">
        {/* Estimate Summary */}
        <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            {isUnlockService ? "Phone Unlock Enquiry" : "Repair Estimate"}
          </p>
          <h2 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
            {selectedBrand} {selectedModel} — {selectedIssue}
          </h2>

          <div className="mt-4 space-y-3 border-t border-[var(--border-crisp)] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--text-secondary)]">
                Estimated Price
              </span>
              <span className="tabular-nums text-lg font-semibold text-[var(--text-primary)]">
                {matchedEstimate && matchedEstimate.estimatedPriceBdt !== null
                  ? `${matchedEstimate.isQuoteAfterDiagnosis ? "From " : ""}${STORE_CONFIG.currencySymbol} ${matchedEstimate.estimatedPriceBdt.toLocaleString("en-BD")}`
                  : "Quote after diagnosis"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Turnaround Time
              </span>
              <span className="font-medium text-[var(--text-primary)]">
                {matchedEstimate?.turnaroundTime ?? "Confirmed after inspection"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Service Warranty
              </span>
              <span className="font-medium text-[var(--text-primary)]">
                {matchedEstimate?.warrantyDays
                  ? `${matchedEstimate.warrantyDays} days`
                  : "Confirm with shop"}
              </span>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 sm:p-6"
        >
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            {isUnlockService ? "Submit Unlock Request" : "Book This Repair"}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {isUnlockService ? "No account needed. The shop will check device ownership and service eligibility before confirming availability, price, and timing." : "No account needed. Pay at shop after testing your repaired device."}
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="repair-customer-name"
                className="block text-xs font-medium text-[var(--text-primary)]"
              >
                Full Name *
              </label>
              <input
                id="repair-customer-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Tariqul Islam"
                className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
              />
            </div>

            <div>
              <label
                htmlFor="repair-phone"
                className="block text-xs font-medium text-[var(--text-primary)]"
              >
                Mobile Number (Bangladesh) *
              </label>
              <input
                id="repair-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="017XXXXXXXX"
                className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
              />
            </div>

            <div>
              <label
                htmlFor="repair-notes"
                className="block text-xs font-medium text-[var(--text-primary)]"
              >
                Issue Notes (Optional)
              </label>
              <textarea
                id="repair-notes"
                rows={3}
                value={issueNotes}
                onChange={(e) => setIssueNotes(e.target.value)}
                placeholder="Describe what happened (e.g., screen flickering after drop)"
                className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-[10px] border border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--status-danger-text)]"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || services.length === 0}
              className="w-full rounded-[10px] bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Generating Ticket..." : "Confirm Repair Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
