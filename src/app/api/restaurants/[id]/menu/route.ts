
import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/server/store";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext,
) {
  try {
    const { id } = await params;
    const restaurantId = decodeURIComponent(id).trim();

    if (!restaurantId) {
      return NextResponse.json(
        { error: "شناسه رستوران معتبر نیست." },
        { status: 400 },
      );
    }

    const db = await readDatabase();

    // پشتیبانی از مسیر قدیمی رستوران آزمایشی
    const actualRestaurantId =
      restaurantId === "1" ? "rest_demo" : restaurantId;

    const restaurant = db.restaurants.find(
      (item) =>
        String(item.id) === actualRestaurantId &&
        item.approved !== false,
    );

    if (!restaurant) {
      return NextResponse.json(
        {
          error: "رستوران پیدا نشد یا هنوز تأیید نشده است.",
          requestedId: restaurantId,
        },
        { status: 404 },
      );
    }

    const foods = db.foods.filter(
      (food) =>
        food.restaurantId === restaurant.id &&
        food.isAvailable,
    );

    return NextResponse.json(
      {
        restaurant,
        foods,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("GET RESTAURANT MENU ERROR:", error);

    return NextResponse.json(
      { error: "خطا در دریافت اطلاعات منوی رستوران." },
      { status: 500 },
    );
  }
}
