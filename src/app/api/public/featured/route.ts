import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/server/store";
export async function GET(){const db=await readDatabase();const restaurants=db.restaurants.filter(r=>r.approved!==false&&r.featured);const foods=db.foods.filter(f=>f.featured&&f.isAvailable).map(f=>({...f,restaurantName:db.restaurants.find(r=>r.id===f.restaurantId)?.name||""}));return NextResponse.json({restaurants,foods});}
