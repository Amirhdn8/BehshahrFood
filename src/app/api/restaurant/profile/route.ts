import { NextResponse } from "next/server";
import { requireRole } from "@/lib/server/session";
import { readDatabase, writeDatabase } from "@/lib/server/store";

export async function GET() {
  const session = await requireRole(["restaurant"]);
  if (!session) return NextResponse.json({ error: "دسترسی رستوران لازم است." }, { status: 403 });
  const db = await readDatabase();
  const restaurant = db.restaurants.find((item) => item.ownerId === session.userId);
  const orders = restaurant ? db.orders.filter((order) => order.restaurantId === restaurant.id) : [];
  return NextResponse.json({ restaurant, orders });
}
export async function PATCH(request: Request) {
  const session = await requireRole(["restaurant"]);
  if (!session) return NextResponse.json({ error: "دسترسی رستوران لازم است." }, { status: 403 });
  const body = await request.json().catch(() => null);
  const db = await readDatabase();
  const restaurant = db.restaurants.find((item) => item.ownerId === session.userId);
  if (!restaurant) return NextResponse.json({ error: "پروفایل رستوران پیدا نشد." }, { status: 404 });
  if (typeof body?.name === "string") restaurant.name = body.name.trim().slice(0, 100);
  if (typeof body?.isOpen === "boolean") restaurant.isOpen = body.isOpen;
  if (typeof body?.description === "string") restaurant.description = body.description.slice(0, 500);
  await writeDatabase(db);
  return NextResponse.json({ restaurant });
}
