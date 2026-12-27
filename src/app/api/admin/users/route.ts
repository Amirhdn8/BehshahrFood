import { NextResponse } from "next/server";
import { requireRole } from "@/lib/server/session";
import { createId, makePasswordHash, readDatabase, writeDatabase } from "@/lib/server/store";

export async function GET() {
  if (!await requireRole(["admin"])) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 });
  const db = await readDatabase();
  return NextResponse.json({ users: db.users.map(({ passwordHash, ...user }) => user) });
}
export async function POST(req: Request) {
  if (!await requireRole(["admin"])) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 });
  const body = await req.json().catch(() => null);
  if (!body || typeof body.name !== "string" || !body.name.trim() || typeof body.email !== "string" || !/^\S+@\S+\.\S+$/.test(body.email) || typeof body.password !== "string" || body.password.length < 8) return NextResponse.json({ error: "نام، ایمیل معتبر و رمز حداقل ۸ کاراکتری لازم است." }, { status: 400 });
  const db = await readDatabase();
  const email = body.email.trim().toLowerCase();
  if (db.users.some(user => user.email.toLowerCase() === email)) return NextResponse.json({ error: "این ایمیل قبلاً ثبت شده است." }, { status: 409 });
  const user = { id: createId("usr"), name: body.name.trim().slice(0, 100), email, passwordHash: makePasswordHash(body.password), role: "customer" as const, createdAt: new Date().toISOString() };
  db.users.push(user); await writeDatabase(db);
  const { passwordHash, ...safeUser } = user;
  return NextResponse.json({ user: safeUser }, { status: 201 });
}
export async function PATCH(req: Request) {
  if (!await requireRole(["admin"])) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 });
  const body = await req.json().catch(() => null); const db = await readDatabase(); const user = db.users.find(item => item.id === body?.id);
  if (!user) return NextResponse.json({ error: "کاربر پیدا نشد." }, { status: 404 });
  if (["customer", "restaurant", "admin"].includes(body.role)) user.role = body.role;
  if (typeof body.name === "string") user.name = body.name.trim().slice(0, 100);
  await writeDatabase(db); return NextResponse.json({ success: true });
}
export async function DELETE(req: Request) {
  const session = await requireRole(["admin"]); if (!session) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id"); const db = await readDatabase();
  if (id === session.userId) return NextResponse.json({ error: "حذف حساب مدیر فعلی مجاز نیست." }, { status: 400 });
  const user = db.users.find(item => item.id === id); if (user?.role === "restaurant") db.restaurants = db.restaurants.filter(item => item.ownerId !== user.id);
  db.users = db.users.filter(item => item.id !== id); await writeDatabase(db); return NextResponse.json({ success: true });
}
