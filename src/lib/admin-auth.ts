import crypto from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

export interface AdminSession {
  email: string;
  role: "admin" | "staff";
  exp: number;
}

function getSessionSecret(): string | null {
  if (process.env.ADMIN_SESSION_SECRET) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  if (process.env.NODE_ENV !== "production") {
    return "dev-only-local-session-secret-change-in-prod";
  }
  return null;
}

function signPayload(payloadBase64: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(payloadBase64)
    .digest("base64url");
}

export function createAdminSessionToken(
  email: string,
  role: "admin" | "staff" = "admin"
): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const session: AdminSession = {
    email,
    role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadBase64 = Buffer.from(JSON.stringify(session), "utf-8").toString(
    "base64url"
  );
  const signature = signPayload(payloadBase64, secret);
  return `${payloadBase64}.${signature}`;
}

export function verifyAdminSessionToken(token: string): AdminSession | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadBase64, providedSig] = parts;
  const expectedSig = signPayload(payloadBase64, secret);

  const providedBuf = Buffer.from(providedSig, "utf-8");
  const expectedBuf = Buffer.from(expectedSig, "utf-8");
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadBase64, "base64url").toString("utf-8")
    ) as AdminSession;
    if (!parsed.email || !parsed.role || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminSessionToken(token);
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export function validateAdminCredentials(
  email: string,
  password: string
): boolean {
  const configuredEmail =
    process.env.ADMIN_EMAIL ||
    (process.env.NODE_ENV !== "production" ? "admin@demo.local" : "");
  const configuredPassword =
    process.env.ADMIN_PASSWORD ||
    (process.env.NODE_ENV !== "production" ? "demo-admin-1234" : "");

  if (!configuredEmail || !configuredPassword) {
    return false;
  }

  return (
    email.trim().toLowerCase() === configuredEmail.trim().toLowerCase() &&
    password === configuredPassword
  );
}

export { COOKIE_NAME, SESSION_TTL_SECONDS };
