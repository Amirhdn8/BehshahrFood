import { NextResponse } from "next/server";
import { getSession } from "@/lib/server/session";
import { readDatabase } from "@/lib/server/store";
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ user: null }, { headers: { "Cache-Control": "no-store, private" } });
  const db = await readDatabase();
  const user = db.users.find((item) => item.id === session.userId);
  return NextResponse.json({ user: user ? { id: user.id, name: user.name, email: user.email, role: user.role } : null }, { headers: { "Cache-Control": "no-store, private" } });
}
