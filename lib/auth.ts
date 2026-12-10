import { createHash, timingSafeEqual } from "crypto";

export const COOKIE = "admin_session";

export function tokenFor(password: string) {
  return createHash("sha256").update("nexlevr-admin:" + password).digest("hex");
}

export function safeEqual(a: string, b: string) {
  const A = Buffer.from(a);
  const B = Buffer.from(b);
  return A.length === B.length && timingSafeEqual(A, B);
}