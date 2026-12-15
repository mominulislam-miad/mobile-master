export function DataLoadError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="mb-6 rounded-[12px] border border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] px-4 py-3 text-sm text-[var(--status-danger-text)]"
    >
      <p className="font-semibold">Some live data could not be loaded.</p>
      <p className="mt-1 break-words">{message}</p>
    </div>
  );
}
