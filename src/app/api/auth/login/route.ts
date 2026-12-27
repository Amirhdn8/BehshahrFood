import { NextResponse } from "next/server";
import { readDatabase, verifyPassword } from "@/lib/server/store";
import { createSession } from "@/lib/server/session";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = String(body?.email || "").trim().toLowerCase();
  const password = String(body?.password || "");
  if (!email || !password) return NextResponse.json({ error: "ایمیل و رمز عبور الزامی است." }, { status: 400 });
  const db = await readDatabase();
  const user = db.users.find((item) => item.email.toLowerCase() === email);
  if (!user || !verifyPassword(password, user.passwordHash)) return NextResponse.json({ error: "اطلاعات ورود صحیح نیست." }, { status: 401 });
  await createSession(user);
  return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}
