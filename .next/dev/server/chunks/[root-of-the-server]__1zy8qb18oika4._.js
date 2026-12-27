module.exports=[(()=>{"use strict";return["[project]/src/app/api/restaurant/menu/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/server/session.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/server/store.ts [app-route] (ecmascript)");
;
;
;
;
;
const FOOD_IMAGE_PATTERN = /^\/uploads\/foods\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/i;
function isManagedFoodImage(image) {
    return FOOD_IMAGE_PATTERN.test(image);
}
async function deleteUnusedFoodImage(image, remainingImages) {
    if (!isManagedFoodImage(image)) return;
    // اگر غذای دیگری از این تصویر استفاده می‌کند، آن را پاک نکن.
    if (remainingImages.includes(image)) return;
    const filename = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].basename(image);
    const uploadDirectory = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].resolve(process.cwd(), "public", "uploads", "foods");
    const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].resolve(uploadDirectory, filename);
    // اطمینان از اینکه فایل فقط داخل پوشه تصاویر غذا قرار دارد.
    if (__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(filePath) !== uploadDirectory) return;
    try {
        await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["unlink"])(filePath);
    } catch (error) {
        // نبودن فایل نباید باعث شکست عملیات حذف یا ویرایش غذا شود.
        if (typeof error === "object" && error !== null && "code" in error && error.code !== "ENOENT") {
            console.error("Food image cleanup failed:", error);
        }
    }
}
async function GET() {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireRole"])([
        "restaurant"
    ]);
    if (!session) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "دسترسی رستوران لازم است."
        }, {
            status: 403
        });
    }
    const db = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readDatabase"])();
    const restaurant = db.restaurants.find((item)=>item.ownerId === session.userId);
    if (!restaurant) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "رستوران پیدا نشد."
        }, {
            status: 404
        });
    }
    const foods = db.foods.filter((food)=>food.restaurantId === restaurant.id);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        foods
    });
}
async function POST(request) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireRole"])([
        "restaurant"
    ]);
    if (!session) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "دسترسی رستوران لازم است."
        }, {
            status: 403
        });
    }
    const body = await request.json().catch(()=>null);
    if (!body || typeof body.name !== "string" || !body.name.trim() || !Number.isFinite(Number(body.price)) || Number(body.price) <= 0 || typeof body.image !== "string" || !isManagedFoodImage(body.image)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "نام، قیمت و تصویر معتبر الزامی است."
        }, {
            status: 400
        });
    }
    const db = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readDatabase"])();
    const restaurant = db.restaurants.find((item)=>item.ownerId === session.userId);
    if (!restaurant) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "رستوران پیدا نشد."
        }, {
            status: 404
        });
    }
    const food = {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createId"])("food"),
        restaurantId: restaurant.id,
        name: body.name.trim().slice(0, 100),
        description: String(body.description || "").slice(0, 1000),
        category: String(body.category || "سایر").slice(0, 60),
        price: Number(body.price),
        image: body.image,
        isAvailable: body.isAvailable !== false,
        createdAt: new Date().toISOString()
    };
    db.foods.unshift(food);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeDatabase"])(db);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        food
    }, {
        status: 201
    });
}
async function PATCH(request) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireRole"])([
        "restaurant"
    ]);
    if (!session) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "دسترسی رستوران لازم است."
        }, {
            status: 403
        });
    }
    const body = await request.json().catch(()=>null);
    if (!body || typeof body.id !== "string") {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "شناسه غذا معتبر نیست."
        }, {
            status: 400
        });
    }
    const db = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readDatabase"])();
    const restaurant = db.restaurants.find((item)=>item.ownerId === session.userId);
    const food = db.foods.find((item)=>item.id === body.id && item.restaurantId === restaurant?.id);
    if (!food) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "غذا پیدا نشد."
        }, {
            status: 404
        });
    }
    const oldImage = food.image;
    if (body.name !== undefined) {
        if (typeof body.name !== "string" || !body.name.trim()) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "نام غذا معتبر نیست."
            }, {
                status: 400
            });
        }
        food.name = body.name.trim().slice(0, 100);
    }
    if (body.description !== undefined) {
        if (typeof body.description !== "string") {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "توضیحات غذا معتبر نیست."
            }, {
                status: 400
            });
        }
        food.description = body.description.slice(0, 1000);
    }
    if (body.category !== undefined) {
        if (typeof body.category !== "string" || !body.category.trim()) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "دسته‌بندی غذا معتبر نیست."
            }, {
                status: 400
            });
        }
        food.category = body.category.trim().slice(0, 60);
    }
    if (body.price !== undefined) {
        const price = Number(body.price);
        if (!Number.isFinite(price) || price <= 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "قیمت غذا معتبر نیست."
            }, {
                status: 400
            });
        }
        food.price = price;
    }
    if (body.image !== undefined) {
        if (typeof body.image !== "string" || !isManagedFoodImage(body.image)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "مسیر تصویر معتبر نیست."
            }, {
                status: 400
            });
        }
        food.image = body.image;
    }
    if (body.isAvailable !== undefined) {
        if (typeof body.isAvailable !== "boolean") {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "وضعیت موجودی معتبر نیست."
            }, {
                status: 400
            });
        }
        food.isAvailable = body.isAvailable;
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeDatabase"])(db);
    if (oldImage !== food.image) {
        await deleteUnusedFoodImage(oldImage, db.foods.map((item)=>item.image));
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        food
    });
}
async function DELETE(request) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireRole"])([
        "restaurant"
    ]);
    if (!session) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "دسترسی رستوران لازم است."
        }, {
            status: 403
        });
    }
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "شناسه غذا ارسال نشده است."
        }, {
            status: 400
        });
    }
    const db = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readDatabase"])();
    const restaurant = db.restaurants.find((item)=>item.ownerId === session.userId);
    const index = db.foods.findIndex((item)=>item.id === id && item.restaurantId === restaurant?.id);
    if (index < 0) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "غذا پیدا نشد."
        }, {
            status: 404
        });
    }
    const [deletedFood] = db.foods.splice(index, 1);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeDatabase"])(db);
    await deleteUnusedFoodImage(deletedFood.image, db.foods.map((item)=>item.image));
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        success: true
    });
}
}),"[project]/src/lib/server/session.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createSession",
    ()=>createSession,
    "destroySession",
    ()=>destroySession,
    "getSession",
    ()=>getSession,
    "requireRole",
    ()=>requireRole
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
;
;
const COOKIE_NAME = "bf_session";
const secret = ()=>process.env.SESSION_SECRET || "local-development-secret-change-before-deploying";
function sign(value) {
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHmac"])("sha256", secret()).update(value).digest("hex");
}
async function createSession(user) {
    const session = {
        userId: user.id,
        role: user.role,
        expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 14
    };
    const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    jar.set(COOKIE_NAME, `${payload}.${sign(payload)}`, {
        httpOnly: true,
        sameSite: "lax",
        secure: ("TURBOPACK compile-time value", "development") === "production",
        path: "/",
        priority: "high",
        maxAge: 60 * 60 * 24 * 14
    });
}
async function destroySession() {
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    jar.delete(COOKIE_NAME);
}
async function getSession() {
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    const raw = jar.get(COOKIE_NAME)?.value;
    if (!raw) return null;
    const [payload, signature] = raw.split(".");
    if (!payload || !signature) return null;
    const expected = Buffer.from(sign(payload), "hex");
    const received = Buffer.from(signature, "hex");
    if (expected.length !== received.length || !(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(expected, received)) return null;
    try {
        const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
        return session.expiresAt > Date.now() ? session : null;
    } catch  {
        return null;
    }
}
async function requireRole(roles) {
    const session = await getSession();
    if (!session || !roles.includes(session.role)) return null;
    return session;
}
}),"[project]/src/lib/server/store.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createId",
    ()=>createId,
    "makePasswordHash",
    ()=>makePasswordHash,
    "readDatabase",
    ()=>readDatabase,
    "verifyPassword",
    ()=>verifyPassword,
    "writeDatabase",
    ()=>writeDatabase
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
;
;
const directory = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), ".data");
const databaseFile = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(directory, "behshahr-food.json");
const hashPassword = (password)=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["scryptSync"])(password, "behshahr-food-v1", 64).toString("hex");
async function seed() {
    const admin = {
        id: "usr_admin",
        name: "مدیر سیستم",
        email: "admin@behshahrfood.local",
        passwordHash: hashPassword("Admin12345!"),
        role: "admin",
        createdAt: new Date().toISOString()
    };
    const restaurantOwner = {
        id: "usr_restaurant",
        name: "مدیر رستوران نمونه",
        email: "restaurant@behshahrfood.local",
        passwordHash: hashPassword("Restaurant12345!"),
        role: "restaurant",
        restaurantId: "rest_demo",
        createdAt: new Date().toISOString()
    };
    const customer = {
        id: "usr_customer",
        name: "مشتری نمونه",
        email: "customer@behshahrfood.local",
        passwordHash: hashPassword("Customer12345!"),
        role: "customer",
        createdAt: new Date().toISOString()
    };
    return {
        users: [
            admin,
            restaurantOwner,
            customer
        ],
        restaurants: [
            {
                id: "rest_demo",
                name: "رستوران نمونه بهشهر",
                ownerId: restaurantOwner.id,
                isOpen: true,
                description: "مدیریت منو و سفارش‌های رستوران"
            }
        ],
        orders: [],
        foods: [
            {
                id: "food_demo_1",
                restaurantId: "rest_demo",
                name: "برگر مخصوص بهشهر",
                description: "گوشت تازه، پنیر و سس مخصوص",
                category: "برگر",
                price: 185000,
                image: "https://cdn.stocksnap.io/img-thumbs/960w/burger-food_G18SFOEWW4.jpg",
                isAvailable: true,
                createdAt: new Date().toISOString()
            },
            {
                id: "food_demo_2",
                restaurantId: "rest_demo",
                name: "پیتزای پپرونی",
                description: "پپرونی، پنیر موزارلا و قارچ",
                category: "پیتزا",
                price: 275000,
                image: "https://cdn.stocksnap.io/img-thumbs/960w/pizza-food_R926LU1YEA.jpg",
                isAvailable: true,
                createdAt: new Date().toISOString()
            },
            {
                id: "food_demo_3",
                restaurantId: "rest_demo",
                name: "مرغ سوخاری ویژه",
                description: "مرغ سوخاری ترد همراه سیب‌زمینی",
                category: "سوخاری",
                price: 210000,
                image: "https://cdn.stocksnap.io/img-thumbs/960w/grilled-chicken_ZKP84YCBWQ.jpg",
                isAvailable: true,
                createdAt: new Date().toISOString()
            }
        ],
        addresses: [],
        favorites: {},
        invoices: []
    };
}
async function readDatabase() {
    await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(directory, {
        recursive: true
    });
    try {
        const parsed = JSON.parse(await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["readFile"])(databaseFile, "utf8"));
        return {
            users: parsed.users || [],
            restaurants: parsed.restaurants || [],
            orders: parsed.orders || [],
            foods: parsed.foods || [],
            addresses: parsed.addresses || [],
            favorites: parsed.favorites || {},
            invoices: parsed.invoices || []
        };
    } catch  {
        const initial = await seed();
        await writeDatabase(initial);
        return initial;
    }
}
async function writeDatabase(database) {
    await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(directory, {
        recursive: true
    });
    await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["writeFile"])(databaseFile, JSON.stringify(database, null, 2), "utf8");
}
function createId(prefix) {
    return `${prefix}_${(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])()}`;
}
function makePasswordHash(password) {
    return hashPassword(password);
}
function verifyPassword(password, hash) {
    const candidate = Buffer.from(hashPassword(password), "hex");
    const expected = Buffer.from(hash, "hex");
    return candidate.length === expected.length && (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(candidate, expected);
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:crypto [external] (node:crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),"[externals]/node:fs/promises [external] (node:fs/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs/promises", () => require("node:fs/promises"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1zy8qb18oika4._.js.map