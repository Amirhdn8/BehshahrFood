import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/server/store";
export async function GET() {
  const db = await readDatabase();
  return NextResponse.json({ restaurants: db.restaurants.filter((r) => r.approved !== false).map((r) => ({ ...r, foods: db.foods.filter((f) => f.restaurantId === r.id && f.isAvailable) })) });
}
