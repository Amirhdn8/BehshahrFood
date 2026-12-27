import { NextResponse } from "next/server";
import { requireRole } from "@/lib/server/session";
import { readDatabase } from "@/lib/server/store";
export async function GET() {
  const session = await requireRole(["admin"]);
  if (!session) return NextResponse.json({ error: "دسترسی مدیر لازم است." }, { status: 403 });
  const db = await readDatabase();
  return NextResponse.json({
    counts: { users: db.users.length, restaurants: db.restaurants.length, orders: db.orders.length, revenue: db.orders.filter((order) => order.status === "delivered").reduce((sum, order) => sum + order.total, 0) },
    users: db.users.map(({ passwordHash, ...user }) => user),
    restaurants: db.restaurants,
    orders: db.orders,
  });
}
