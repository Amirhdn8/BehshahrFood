import { NextResponse } from "next/server";
import { createId, makePasswordHash, readDatabase, writeDatabase } from "@/lib/server/store";
import { createSession } from "@/lib/server/session";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  // Public signup is customer-only. Restaurant accounts are provisioned by admins.
  const name = String(body?.name || "").trim();
  const email = String(body?.email || "").trim().toLowerCase();
  const password = String(body?.password || "");
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 10) return NextResponse.json({ error: "نام، ایمیل معتبر و رمز حداقل ۱۰ کاراکتری وارد کنید." }, { status: 400 });
  const db = await readDatabase();
  if (db.users.some((user) => user.email === email)) return NextResponse.json({ error: "این ایمیل قبلاً ثبت شده است." }, { status: 409 });
  const user = { id: createId("usr"), name: name.slice(0, 80), email, passwordHash: makePasswordHash(password), role: "customer" as const, createdAt: new Date().toISOString() };
  db.users.push(user);
  await writeDatabase(db);
  await createSession(user);
  return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } }, { status: 201 });
}
