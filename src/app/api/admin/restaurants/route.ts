import { NextResponse } from "next/server";
import { requireRole } from "@/lib/server/session";
import { createId, makePasswordHash, readDatabase, writeDatabase } from "@/lib/server/store";
export async function GET() { if (!await requireRole(["admin"])) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 }); const db = await readDatabase(); return NextResponse.json({ restaurants: db.restaurants }); }
export async function POST(req: Request) {
  if (!await requireRole(["admin"])) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 });
  const body = await req.json().catch(() => null);
  if (!body || typeof body.name !== "string" || !body.name.trim() || typeof body.ownerName !== "string" || !body.ownerName.trim() || typeof body.email !== "string" || !/^\S+@\S+\.\S+$/.test(body.email) || typeof body.password !== "string" || body.password.length < 8) return NextResponse.json({ error: "نام رستوران، نام مدیر، ایمیل معتبر و رمز حداقل ۸ کاراکتری لازم است." }, { status: 400 });
  const db = await readDatabase(); const email = body.email.trim().toLowerCase();
  if (db.users.some(user => user.email.toLowerCase() === email)) return NextResponse.json({ error: "این ایمیل قبلاً ثبت شده است." }, { status: 409 });
  const ownerId = createId("usr"); const restaurantId = createId("rest");
  db.users.push({ id: ownerId, name: body.ownerName.trim(), email, passwordHash: makePasswordHash(body.password), role: "restaurant", restaurantId, createdAt: new Date().toISOString() });
  const restaurant = { id: restaurantId, ownerId, name: body.name.trim().slice(0, 100), description: String(body.description || "").slice(0, 500), image: String(body.image || ""), isOpen: false, approved: true, featured: false };
  db.restaurants.push(restaurant); await writeDatabase(db); return NextResponse.json({ restaurant }, { status: 201 });
}
export async function PATCH(req: Request) { if (!await requireRole(["admin"])) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 }); const b = await req.json().catch(() => null); const db = await readDatabase(); const r = db.restaurants.find(x => x.id === b?.id); if (!r) return NextResponse.json({ error: "رستوران پیدا نشد." }, { status: 404 }); if (typeof b.approved === "boolean") r.approved = b.approved; if (typeof b.isOpen === "boolean") r.isOpen = b.isOpen; if (typeof b.featured === "boolean") r.featured = b.featured; if (typeof b.name === "string") r.name = b.name.slice(0, 100); await writeDatabase(db); return NextResponse.json({ restaurant: r }); }
export async function DELETE(req: Request) { if (!await requireRole(["admin"])) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 }); const id = new URL(req.url).searchParams.get("id"); const db = await readDatabase(); const restaurant = db.restaurants.find(x => x.id === id); if (restaurant) db.users = db.users.filter(user => user.id !== restaurant.ownerId); db.restaurants = db.restaurants.filter(x => x.id !== id); db.foods = db.foods.filter(x => x.restaurantId !== id); await writeDatabase(db); return NextResponse.json({ success: true }); }
