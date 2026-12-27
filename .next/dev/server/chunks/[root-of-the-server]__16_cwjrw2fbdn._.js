module.exports=[(()=>{"use strict";return["[project]/src/app/api/auth/me/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/server/session.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/server/store.ts [app-route] (ecmascript)");
;
;
;
async function GET() {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSession"])();
    if (!session) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        user: null
    }, {
        headers: {
            "Cache-Control": "no-store, private"
        }
    });
    const db = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readDatabase"])();
    const user = db.users.find((item)=>item.id === session.userId);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        user: user ? {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        } : null
    }, {
        headers: {
            "Cache-Control": "no-store, private"
        }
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
const now = ()=>new Date().toISOString();
// تصاویر پیش‌فرض از Wikimedia Commons
const images = {
    burger: "https://commons.wikimedia.org/wiki/Special:FilePath/A_homemade_hamburger.jpg",
    burgerTwo: "https://commons.wikimedia.org/wiki/Special:FilePath/Hamburger_v.jpg",
    pizza: "https://commons.wikimedia.org/wiki/Special:FilePath/Pizza_food.jpg",
    fries: "https://commons.wikimedia.org/wiki/Special:FilePath/French_fries.jpeg",
    kebab: "https://commons.wikimedia.org/wiki/Special:FilePath/Kebab_Bakhtyari.jpg",
    persianFood: "https://commons.wikimedia.org/wiki/Special:FilePath/Persian_grilled_kebab_with_saffron_rice_and_assorted_side_dishes.jpg",
    chicken: "https://commons.wikimedia.org/wiki/Special:FilePath/Fried_Chicken.jpg",
    chickenSauce: "https://commons.wikimedia.org/wiki/Special:FilePath/Fried_chicken_with_sauce.jpg",
    cappuccino: "https://commons.wikimedia.org/wiki/Special:FilePath/Cappuccino_Coffee.jpg",
    cake: "https://commons.wikimedia.org/wiki/Special:FilePath/ChocolateCake.jpg"
};
async function seed() {
    const createdAt = now();
    const users = [
        {
            id: "usr_admin",
            name: "مدیر سیستم",
            email: "admin@behshahrfood.local",
            passwordHash: hashPassword("Admin12345!"),
            role: "admin",
            createdAt
        },
        {
            id: "usr_restaurant",
            name: "مدیر رستوران بهشهر برگر",
            email: "restaurant@behshahrfood.local",
            passwordHash: hashPassword("Restaurant12345!"),
            role: "restaurant",
            restaurantId: "rest_demo",
            createdAt
        },
        {
            id: "usr_rest_2",
            name: "مدیر کافه رستوران نارنج",
            email: "narang@behshahrfood.local",
            passwordHash: hashPassword("Narang12345!"),
            role: "restaurant",
            restaurantId: "rest_narang",
            createdAt
        },
        {
            id: "usr_rest_3",
            name: "مدیر پیتزا پلاس",
            email: "pizzaplus@behshahrfood.local",
            passwordHash: hashPassword("Pizza12345!"),
            role: "restaurant",
            restaurantId: "rest_pizzaplus",
            createdAt
        },
        {
            id: "usr_rest_4",
            name: "مدیر غذای خانگی مادر",
            email: "madar@behshahrfood.local",
            passwordHash: hashPassword("Madar12345!"),
            role: "restaurant",
            restaurantId: "rest_madar",
            createdAt
        },
        {
            id: "usr_rest_5",
            name: "مدیر سوخاری طلایی",
            email: "golden@behshahrfood.local",
            passwordHash: hashPassword("Golden12345!"),
            role: "restaurant",
            restaurantId: "rest_golden",
            createdAt
        },
        {
            id: "usr_customer",
            name: "مشتری نمونه",
            email: "customer@behshahrfood.local",
            passwordHash: hashPassword("Customer12345!"),
            role: "customer",
            createdAt
        }
    ];
    const restaurants = [
        {
            id: "rest_demo",
            name: "بهشهر برگر",
            ownerId: "usr_restaurant",
            isOpen: true,
            approved: true,
            featured: true,
            category: "فست فود",
            address: "بهشهر، خیابان امام",
            description: "انواع برگرهای دست‌ساز با گوشت تازه، نان روز و سس‌های اختصاصی.",
            image: images.burger
        },
        {
            id: "rest_narang",
            name: "کافه رستوران نارنج",
            ownerId: "usr_rest_2",
            isOpen: true,
            approved: true,
            featured: true,
            category: "کافه و ایرانی",
            address: "بهشهر، خیابان شهید هاشمی‌نژاد",
            description: "محیطی دلنشین با غذاهای ایرانی، نوشیدنی‌های گرم و دسرهای تازه.",
            image: images.cappuccino
        },
        {
            id: "rest_pizzaplus",
            name: "پیتزا پلاس",
            ownerId: "usr_rest_3",
            isOpen: true,
            approved: true,
            featured: true,
            category: "پیتزا",
            address: "بهشهر، بلوار امام رضا",
            description: "پیتزاهای تنوری با پنیر موزارلا، مواد اولیه تازه و خمیر مخصوص.",
            image: images.pizza
        },
        {
            id: "rest_madar",
            name: "غذای خانگی مادر",
            ownerId: "usr_rest_4",
            isOpen: true,
            approved: true,
            featured: true,
            category: "غذای ایرانی",
            address: "بهشهر، خیابان فرودگاه",
            description: "غذاهای اصیل ایرانی با عطر و طعم غذای خانگی و مواد اولیه روز.",
            image: images.persianFood
        },
        {
            id: "rest_golden",
            name: "سوخاری طلایی",
            ownerId: "usr_rest_5",
            isOpen: true,
            approved: true,
            featured: true,
            category: "سوخاری",
            address: "بهشهر، میدان شهرداری",
            description: "مرغ سوخاری ترد، فیله‌های مزه‌دار و ساندویچ‌های خوشمزه.",
            image: images.chicken
        }
    ];
    const foods = [
        // بهشهر برگر
        {
            id: "food_demo_1",
            restaurantId: "rest_demo",
            name: "برگر مخصوص بهشهر",
            description: "برگر گوشت تازه با پنیر چدار، کاهو و سس مخصوص سرآشپز.",
            category: "برگر",
            price: 185000,
            image: images.burger,
            isAvailable: true,
            featured: true,
            createdAt
        },
        {
            id: "food_demo_2",
            restaurantId: "rest_demo",
            name: "چیزبرگر دوبل",
            description: "دو لایه گوشت گریل‌شده، پنیر چدار و نان تازه.",
            category: "برگر",
            price: 245000,
            image: images.burgerTwo,
            isAvailable: true,
            createdAt
        },
        {
            id: "food_demo_3",
            restaurantId: "rest_demo",
            name: "سیب زمینی ویژه",
            description: "سیب زمینی سرخ‌شده با پنیر و سس مخصوص.",
            category: "پیش غذا",
            price: 95000,
            image: images.fries,
            isAvailable: true,
            createdAt
        },
        // کافه رستوران نارنج
        {
            id: "food_narang_1",
            restaurantId: "rest_narang",
            name: "چلو جوجه زعفرانی",
            description: "جوجه کباب زعفرانی با برنج ایرانی و گوجه کبابی.",
            category: "غذای ایرانی",
            price: 230000,
            image: images.persianFood,
            isAvailable: true,
            featured: true,
            createdAt
        },
        {
            id: "food_narang_2",
            restaurantId: "rest_narang",
            name: "کاپوچینو",
            description: "اسپرسو تازه با شیر بخار داده شده و فوم لطیف.",
            category: "نوشیدنی",
            price: 85000,
            image: images.cappuccino,
            isAvailable: true,
            createdAt
        },
        {
            id: "food_narang_3",
            restaurantId: "rest_narang",
            name: "کیک شکلاتی",
            description: "کیک شکلاتی تازه با روکش شکلات و خامه.",
            category: "دسر",
            price: 110000,
            image: images.cake,
            isAvailable: true,
            createdAt
        },
        // پیتزا پلاس
        {
            id: "food_pizza_1",
            restaurantId: "rest_pizzaplus",
            name: "پیتزا پپرونی",
            description: "پپرونی، پنیر موزارلا، قارچ و سس مخصوص.",
            category: "پیتزا",
            price: 275000,
            image: images.pizza,
            isAvailable: true,
            featured: true,
            createdAt
        },
        {
            id: "food_pizza_2",
            restaurantId: "rest_pizzaplus",
            name: "پیتزا مخلوط",
            description: "ترکیب ژامبون، قارچ، فلفل دلمه‌ای و پنیر.",
            category: "پیتزا",
            price: 260000,
            image: images.pizza,
            isAvailable: true,
            createdAt
        },
        {
            id: "food_pizza_3",
            restaurantId: "rest_pizzaplus",
            name: "نان سیر",
            description: "نان تازه با کره سیر و پنیر کش‌دار.",
            category: "پیش غذا",
            price: 105000,
            image: images.fries,
            isAvailable: true,
            createdAt
        },
        // غذای خانگی مادر
        {
            id: "food_madar_1",
            restaurantId: "rest_madar",
            name: "زرشک پلو با مرغ",
            description: "مرغ زعفرانی همراه برنج ایرانی و زرشک تازه.",
            category: "غذای ایرانی",
            price: 220000,
            image: images.persianFood,
            isAvailable: true,
            featured: true,
            createdAt
        },
        {
            id: "food_madar_2",
            restaurantId: "rest_madar",
            name: "قورمه سبزی",
            description: "خورشت قورمه سبزی جاافتاده با گوشت و لوبیا.",
            category: "خورشت",
            price: 210000,
            image: images.kebab,
            isAvailable: true,
            createdAt
        },
        {
            id: "food_madar_3",
            restaurantId: "rest_madar",
            name: "کباب کوبیده",
            description: "دو سیخ کباب کوبیده با برنج و گوجه کبابی.",
            category: "کباب",
            price: 250000,
            image: images.kebab,
            isAvailable: true,
            createdAt
        },
        // سوخاری طلایی
        {
            id: "food_golden_1",
            restaurantId: "rest_golden",
            name: "مرغ سوخاری سه تکه",
            description: "سه تکه مرغ سوخاری ترد با ادویه مخصوص.",
            category: "سوخاری",
            price: 210000,
            image: images.chicken,
            isAvailable: true,
            featured: true,
            createdAt
        },
        {
            id: "food_golden_2",
            restaurantId: "rest_golden",
            name: "فیله سوخاری",
            description: "فیله مرغ ترد با سس مخصوص و سیب زمینی.",
            category: "سوخاری",
            price: 195000,
            image: images.chickenSauce,
            isAvailable: true,
            createdAt
        },
        {
            id: "food_golden_3",
            restaurantId: "rest_golden",
            name: "ساندویچ مرغ سوخاری",
            description: "مرغ سوخاری، کاهو، خیارشور و سس مخصوص.",
            category: "ساندویچ",
            price: 175000,
            image: images.chicken,
            isAvailable: true,
            createdAt
        }
    ];
    return {
        users,
        restaurants,
        orders: [],
        foods,
        addresses: [],
        favorites: {},
        invoices: []
    };
}
/**
 * اطلاعات پیش‌فرض را به دیتابیس موجود اضافه می‌کند.
 * فقط عکس‌های پیش‌فرض قدیمی تغییر می‌کنند.
 * عکس‌های آپلودی کاربران و رستوران‌ها دست‌نخورده باقی می‌مانند.
 */ async function addDefaultData(database) {
    const defaults = await seed();
    for (const user of defaults.users){
        if (!database.users.some((item)=>item.id === user.id)) {
            database.users.push(user);
        }
    }
    for (const restaurant of defaults.restaurants){
        const existing = database.restaurants.find((item)=>item.id === restaurant.id);
        if (!existing) {
            database.restaurants.push(restaurant);
        } else {
            Object.assign(existing, {
                description: existing.description || restaurant.description,
                category: existing.category || restaurant.category,
                address: existing.address || restaurant.address,
                approved: existing.approved ?? restaurant.approved,
                featured: existing.featured ?? restaurant.featured
            });
            // فقط عکس قدیمی Unsplash جایگزین می‌شود.
            if (existing.image?.includes("images.unsplash.com") || !existing.image) {
                existing.image = restaurant.image;
            }
        }
    }
    for (const food of defaults.foods){
        const existing = database.foods.find((item)=>item.id === food.id);
        if (!existing) {
            database.foods.push(food);
        } else if (existing.image?.includes("images.unsplash.com") || !existing.image) {
            // عکس‌های آپلودشده یا عکس‌های سفارشی تغییر نمی‌کنند.
            existing.image = food.image;
        }
    }
    return database;
}
async function readDatabase() {
    await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(directory, {
        recursive: true
    });
    try {
        const parsed = JSON.parse(await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["readFile"])(databaseFile, "utf8"));
        const database = {
            users: parsed.users || [],
            restaurants: parsed.restaurants || [],
            orders: parsed.orders || [],
            foods: parsed.foods || [],
            addresses: parsed.addresses || [],
            favorites: parsed.favorites || {},
            invoices: parsed.invoices || []
        };
        await addDefaultData(database);
        await writeDatabase(database);
        return database;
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

//# sourceMappingURL=%5Broot-of-the-server%5D__16_cwjrw2fbdn._.js.map