import { NextResponse } from "next/server";
import { requireRole } from "@/lib/server/session";
import { readDatabase, writeDatabase } from "@/lib/server/store";

const allowed = ["pending", "confirmed", "preparing", "delivering", "delivered", "cancelled"] as const;
export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requireRole(["admin", "restaurant"]);
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز." }, { status: 403 });
  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  if (!allowed.includes(body?.status)) return NextResponse.json({ error: "وضعیت سفارش معتبر نیست." }, { status: 400 });
  const db = await readDatabase();
  const order = db.orders.find((item) => item.id === id);
  if (!order) return NextResponse.json({ error: "سفارش پیدا نشد." }, { status: 404 });
  if (session.role === "restaurant" && !db.restaurants.some((item) => item.id === order.restaurantId && item.ownerId === session.userId)) return NextResponse.json({ error: "این سفارش متعلق به رستوران شما نیست." }, { status: 403 });
  order.status = body.status;
  await writeDatabase(db);
  return NextResponse.json({ order });
}
