import { NextResponse } from "next/server";
import { requireRole } from "@/lib/server/session";
import { readDatabase, writeDatabase } from "@/lib/server/store";
export async function GET(){const s=await requireRole(["customer"]);if(!s)return NextResponse.json({error:"ابتدا وارد شوید."},{status:401});const db=await readDatabase();return NextResponse.json({ids:db.favorites[s.userId]||[]});}
export async function POST(req:Request){const s=await requireRole(["customer"]);if(!s)return NextResponse.json({error:"ابتدا وارد شوید."},{status:401});const b=await req.json().catch(()=>null);if(typeof b?.id!=="string")return NextResponse.json({error:"شناسه نامعتبر است."},{status:400});const db=await readDatabase();const ids=db.favorites[s.userId]||[];db.favorites[s.userId]=ids.includes(b.id)?ids.filter(x=>x!==b.id):[...ids,b.id];await writeDatabase(db);return NextResponse.json({ids:db.favorites[s.userId]});}
