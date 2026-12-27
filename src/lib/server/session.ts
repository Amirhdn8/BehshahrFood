import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { Role, User } from "./store";

const COOKIE_NAME = "bf_session";
const secret = () => process.env.SESSION_SECRET || "local-development-secret-change-before-deploying";

type Session = { userId: string; role: Role; expiresAt: number };
function sign(value: string) { return createHmac("sha256", secret()).update(value).digest("hex"); }

export async function createSession(user: User) {
  const session: Session = { userId: user.id, role: user.role, expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 14 };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  const jar = await cookies();
  jar.set(COOKIE_NAME, `${payload}.${sign(payload)}`, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", priority: "high", maxAge: 60 * 60 * 24 * 14 });
}

export async function destroySession() {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}

export async function getSession(): Promise<Session | null> {
  const jar = await cookies();
  const raw = jar.get(COOKIE_NAME)?.value;
  if (!raw) return null;
  const [payload, signature] = raw.split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload), "hex");
  const received = Buffer.from(signature, "hex");
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Session;
    return session.expiresAt > Date.now() ? session : null;
  } catch { return null; }
}

export async function requireRole(roles: Role[]) {
  const session = await getSession();
  if (!session || !roles.includes(session.role)) return null;
  return session;
}
