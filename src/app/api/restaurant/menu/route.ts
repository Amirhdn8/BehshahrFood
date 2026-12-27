
import { NextResponse } from "next/server";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { requireRole } from "@/lib/server/session";
import { createId, readDatabase, writeDatabase } from "@/lib/server/store";

const FOOD_IMAGE_PATTERN =
  /^\/uploads\/foods\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/i;

function isManagedFoodImage(image: string): boolean {
  return FOOD_IMAGE_PATTERN.test(image);
}

async function deleteUnusedFoodImage(
  image: string,
  remainingImages: string[]
) {
  if (!isManagedFoodImage(image)) return;

  // اگر غذای دیگری از این تصویر استفاده می‌کند، آن را پاک نکن.
  if (remainingImages.includes(image)) return;

  const filename = path.basename(image);
  const uploadDirectory = path.resolve(
    process.cwd(),
    "public",
    "uploads",
    "foods"
  );
  const filePath = path.resolve(uploadDirectory, filename);

  // اطمینان از اینکه فایل فقط داخل پوشه تصاویر غذا قرار دارد.
  if (path.dirname(filePath) !== uploadDirectory) return;

  try {
    await unlink(filePath);
  } catch (error) {
    // نبودن فایل نباید باعث شکست عملیات حذف یا ویرایش غذا شود.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code !== "ENOENT"
    ) {
      console.error("Food image cleanup failed:", error);
    }
  }
}

export async function GET() {
  const session = await requireRole(["restaurant"]);

  if (!session) {
    return NextResponse.json(
      { error: "دسترسی رستوران لازم است." },
      { status: 403 }
    );
  }

  const db = await readDatabase();
  const restaurant = db.restaurants.find(
    (item) => item.ownerId === session.userId
  );

  if (!restaurant) {
    return NextResponse.json(
      { error: "رستوران پیدا نشد." },
      { status: 404 }
    );
  }

  const foods = db.foods.filter(
    (food) => food.restaurantId === restaurant.id
  );

  return NextResponse.json({ foods });
}

export async function POST(request: Request) {
  const session = await requireRole(["restaurant"]);

  if (!session) {
    return NextResponse.json(
      { error: "دسترسی رستوران لازم است." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    !body.name.trim() ||
    !Number.isFinite(Number(body.price)) ||
    Number(body.price) <= 0 ||
    typeof body.image !== "string" ||
    !isManagedFoodImage(body.image)
  ) {
    return NextResponse.json(
      { error: "نام، قیمت و تصویر معتبر الزامی است." },
      { status: 400 }
    );
  }

  const db = await readDatabase();
  const restaurant = db.restaurants.find(
    (item) => item.ownerId === session.userId
  );

  if (!restaurant) {
    return NextResponse.json(
      { error: "رستوران پیدا نشد." },
      { status: 404 }
    );
  }

  const food = {
    id: createId("food"),
    restaurantId: restaurant.id,
    name: body.name.trim().slice(0, 100),
    description: String(body.description || "").slice(0, 1000),
    category: String(body.category || "سایر").slice(0, 60),
    price: Number(body.price),
    image: body.image,
    isAvailable: body.isAvailable !== false,
    createdAt: new Date().toISOString(),
  };

  db.foods.unshift(food);
  await writeDatabase(db);

  return NextResponse.json({ food }, { status: 201 });
}

export async function PATCH(request: Request) {
  const session = await requireRole(["restaurant"]);

  if (!session) {
    return NextResponse.json(
      { error: "دسترسی رستوران لازم است." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);

  if (!body || typeof body.id !== "string") {
    return NextResponse.json(
      { error: "شناسه غذا معتبر نیست." },
      { status: 400 }
    );
  }

  const db = await readDatabase();
  const restaurant = db.restaurants.find(
    (item) => item.ownerId === session.userId
  );

  const food = db.foods.find(
    (item) =>
      item.id === body.id &&
      item.restaurantId === restaurant?.id
  );

  if (!food) {
    return NextResponse.json(
      { error: "غذا پیدا نشد." },
      { status: 404 }
    );
  }

  const oldImage = food.image;

  if (body.name !== undefined) {
    if (
      typeof body.name !== "string" ||
      !body.name.trim()
    ) {
      return NextResponse.json(
        { error: "نام غذا معتبر نیست." },
        { status: 400 }
      );
    }

    food.name = body.name.trim().slice(0, 100);
  }

  if (body.description !== undefined) {
    if (typeof body.description !== "string") {
      return NextResponse.json(
        { error: "توضیحات غذا معتبر نیست." },
        { status: 400 }
      );
    }

    food.description = body.description.slice(0, 1000);
  }

  if (body.category !== undefined) {
    if (
      typeof body.category !== "string" ||
      !body.category.trim()
    ) {
      return NextResponse.json(
        { error: "دسته‌بندی غذا معتبر نیست." },
        { status: 400 }
      );
    }

    food.category = body.category.trim().slice(0, 60);
  }

  if (body.price !== undefined) {
    const price = Number(body.price);

    if (!Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: "قیمت غذا معتبر نیست." },
        { status: 400 }
      );
    }

    food.price = price;
  }

  if (body.image !== undefined) {
    if (
      typeof body.image !== "string" ||
      !isManagedFoodImage(body.image)
    ) {
      return NextResponse.json(
        { error: "مسیر تصویر معتبر نیست." },
        { status: 400 }
      );
    }

    food.image = body.image;
  }

  if (body.isAvailable !== undefined) {
    if (typeof body.isAvailable !== "boolean") {
      return NextResponse.json(
        { error: "وضعیت موجودی معتبر نیست." },
        { status: 400 }
      );
    }

    food.isAvailable = body.isAvailable;
  }

  await writeDatabase(db);

  if (oldImage !== food.image) {
    await deleteUnusedFoodImage(
      oldImage,
      db.foods.map((item) => item.image)
    );
  }

  return NextResponse.json({ food });
}

export async function DELETE(request: Request) {
  const session = await requireRole(["restaurant"]);

  if (!session) {
    return NextResponse.json(
      { error: "دسترسی رستوران لازم است." },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "شناسه غذا ارسال نشده است." },
      { status: 400 }
    );
  }

  const db = await readDatabase();
  const restaurant = db.restaurants.find(
    (item) => item.ownerId === session.userId
  );

  const index = db.foods.findIndex(
    (item) =>
      item.id === id &&
      item.restaurantId === restaurant?.id
  );

  if (index < 0) {
    return NextResponse.json(
      { error: "غذا پیدا نشد." },
      { status: 404 }
    );
  }

  const [deletedFood] = db.foods.splice(index, 1);

  await writeDatabase(db);

  await deleteUnusedFoodImage(
    deletedFood.image,
    db.foods.map((item) => item.image)
  );

  return NextResponse.json({ success: true });
}
