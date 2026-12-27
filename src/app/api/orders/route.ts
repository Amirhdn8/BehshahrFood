import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/server/session";
import { createId, readDatabase, writeDatabase } from "@/lib/server/store";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "ابتدا وارد حساب شوید." }, { status: 401 });
  const db = await readDatabase();
  const orders = session.role === "admin" ? db.orders : session.role === "restaurant"
    ? db.orders.filter((order) => db.restaurants.some((restaurant) => restaurant.ownerId === session.userId && restaurant.id === order.restaurantId))
    : db.orders.filter((order) => order.userId === session.userId);
  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  const session = await requireRole(["customer"]);
  if (!session) return NextResponse.json({ error: "برای ثبت سفارش با حساب مشتری وارد شوید." }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!Array.isArray(body?.items) || body.items.length === 0 || !body.address) return NextResponse.json({ error: "اقلام سفارش و نشانی تحویل الزامی است." }, { status: 400 });
  const db = await readDatabase();
  const restaurantId = String(body.restaurantId || "rest_demo");
  const restaurant = db.restaurants.find((item) => item.id === restaurantId);
  if (!restaurant) return NextResponse.json({ error: "رستوران پیدا نشد." }, { status: 404 });
  if (!restaurant.isOpen) return NextResponse.json({ error: "این رستوران در حال حاضر سفارش نمی‌پذیرد." }, { status: 409 });
  const items = body.items.map((item: { name?: string; quantity?: number; unitPrice?: number }) => ({
    name: String(item.name || "محصول"), quantity: Math.max(1, Math.min(50, Number(item.quantity) || 1)),
    unitPrice: Math.max(0, Number(item.unitPrice) || 0),
  }));
  const order = { id: createId("ord"), userId: session.userId, restaurantId, restaurantName: restaurant.name, items, total: items.reduce((sum: number, item: { quantity: number; unitPrice: number }) => sum + item.quantity * item.unitPrice, 0), status: "pending" as const, address: String(body.address).slice(0, 500), createdAt: new Date().toISOString() };
  db.orders.unshift(order);
  const customer = db.users.find((user) => user.id === session.userId);
  db.invoices = db.invoices || [];
  db.invoices.unshift({ id: createId("inv"), orderId: order.id, restaurantId, restaurantName: restaurant.name, customerName: customer?.name || "مشتری", amount: order.total, createdAt: order.createdAt, status: "issued" });
  await writeDatabase(db);
  return NextResponse.json({ order }, { status: 201 });
}
