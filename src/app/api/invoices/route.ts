import { NextResponse } from "next/server";
import { getSession } from "@/lib/server/session";
import { readDatabase } from "@/lib/server/store";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "ابتدا وارد حساب شوید." }, { status: 401 });
  if (session.role !== "admin" && session.role !== "restaurant") {
    return NextResponse.json({ error: "دسترسی به فاکتورها مجاز نیست." }, { status: 403 });
  }
  const db = await readDatabase();
  const invoices = session.role === "admin"
    ? (db.invoices || [])
    : (db.invoices || []).filter((invoice) => db.restaurants.some((restaurant) => restaurant.id === invoice.restaurantId && restaurant.ownerId === session.userId));
  return NextResponse.json({ invoices });
}
