import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "admin_session";
export const ADMIN_SESSION_SECONDS = 86_400;
const DEMO_PASSWORD = "admin123";

export function adminPassword() {
  const password = process.env.ADMIN_PASSWORD;
  if (process.env.NODE_ENV === "production") {
    return password && password !== DEMO_PASSWORD ? password : undefined;
  }
  return password || DEMO_PASSWORD;
}

function sign(expires: string, password: string) {
  return createHmac("sha256", password).update(`anwa-admin-session:${expires}`).digest("hex");
}

export function createAdminSession(password: string) {
  const expires = String(Date.now() + ADMIN_SESSION_SECONDS * 1_000);
  return `${expires}.${sign(expires, password)}`;
}

export function isAdminSession(value: string | undefined) {
  const password = adminPassword();
  if (!password || !value || !/^\d{13}\.[a-f0-9]{64}$/.test(value)) return false;
  const [expires, signature] = value.split(".");
  return Number(expires) > Date.now()
    && timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(sign(expires, password), "hex"));
}
