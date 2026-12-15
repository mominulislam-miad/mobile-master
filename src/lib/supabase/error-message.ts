type SupabaseErrorFields = {
  message?: unknown;
  details?: unknown;
  hint?: unknown;
  code?: unknown;
};

function text(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

/** Convert Supabase's plain PostgREST error objects and thrown errors to useful text. */
export function getSupabaseErrorMessage(error: unknown): string {
  const fields: SupabaseErrorFields =
    error && typeof error === "object"
      ? (error as SupabaseErrorFields)
      : {};
  const message =
    text(fields.message) ??
    (error instanceof Error ? text(error.message) : undefined) ??
    text(error);
  const details = text(fields.details);
  const hint = text(fields.hint);
  const code = text(fields.code);

  if (!message && !details && !hint && !code) return "Unexpected database error.";
  return [
    message,
    details && `Details: ${details}`,
    hint && `Hint: ${hint}`,
    code && `Code: ${code}`,
  ].filter(Boolean).join(" — ");
}
