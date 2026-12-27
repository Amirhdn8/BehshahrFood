
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID, scryptSync, timingSafeEqual } from "node:crypto";

export type Role = "customer" | "restaurant" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  restaurantId?: string;
  createdAt: string;
};

export type Order = {
  id: string;
  userId: string;
  restaurantId: string;
  restaurantName: string;
  items: Array<{ name: string; quantity: number; unitPrice: number }>;
  total: number;
  status:
    | "pending"
    | "confirmed"
    | "preparing"
    | "delivering"
    | "delivered"
    | "cancelled";
  address: string;
  createdAt: string;
};

export type Restaurant = {
  id: string;
  name: string;
  ownerId: string;
  isOpen: boolean;
  description: string;
  image?: string;
  category?: string;
  address?: string;
  approved?: boolean;
  featured?: boolean;
};

export type Food = {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image: string;
  isAvailable: boolean;
  featured?: boolean;
  createdAt: string;
};

export type Address = {
  id: string;
  userId: string;
  title: string;
  address: string;
  phone: string;
};

export type Invoice = {
  id: string;
  orderId: string;
  restaurantId: string;
  restaurantName: string;
  customerName: string;
  amount: number;
  createdAt: string;
  status: "issued";
};

type Database = {
  users: User[];
  restaurants: Restaurant[];
  orders: Order[];
  foods: Food[];
  addresses: Address[];
  favorites: Record<string, string[]>;
  invoices: Invoice[];
};

const directory = path.join(process.cwd(), ".data");
const databaseFile = path.join(directory, "behshahr-food.json");

const hashPassword = (password: string) =>
  scryptSync(password, "behshahr-food-v1", 64).toString("hex");

const now = () => new Date().toISOString();

// تصاویر پیش‌فرض از Wikimedia Commons
const images = {
  burger: "https://commons.wikimedia.org/wiki/Special:FilePath/A_homemade_hamburger.jpg",
  burgerTwo: "https://commons.wikimedia.org/wiki/Special:FilePath/Hamburger_v.jpg",
  pizza: "https://commons.wikimedia.org/wiki/Special:FilePath/Pizza_food.jpg",
  fries: "https://commons.wikimedia.org/wiki/Special:FilePath/French_fries.jpeg",
  kebab: "https://commons.wikimedia.org/wiki/Special:FilePath/Kebab_Bakhtyari.jpg",
  persianFood:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Persian_grilled_kebab_with_saffron_rice_and_assorted_side_dishes.jpg",
  chicken: "https://commons.wikimedia.org/wiki/Special:FilePath/Fried_Chicken.jpg",
  chickenSauce:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Fried_chicken_with_sauce.jpg",
  cappuccino:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Cappuccino_Coffee.jpg",
  cake: "https://commons.wikimedia.org/wiki/Special:FilePath/ChocolateCake.jpg",
};

async function seed(): Promise<Database> {
  const createdAt = now();

  const users: User[] = [
    {
      id: "usr_admin",
      name: "مدیر سیستم",
      email: "admin@behshahrfood.local",
      passwordHash: hashPassword("Admin12345!"),
      role: "admin",
      createdAt,
    },
    {
      id: "usr_restaurant",
      name: "مدیر رستوران بهشهر برگر",
      email: "restaurant@behshahrfood.local",
      passwordHash: hashPassword("Restaurant12345!"),
      role: "restaurant",
      restaurantId: "rest_demo",
      createdAt,
    },
    {
      id: "usr_rest_2",
      name: "مدیر کافه رستوران نارنج",
      email: "narang@behshahrfood.local",
      passwordHash: hashPassword("Narang12345!"),
      role: "restaurant",
      restaurantId: "rest_narang",
      createdAt,
    },
    {
      id: "usr_rest_3",
      name: "مدیر پیتزا پلاس",
      email: "pizzaplus@behshahrfood.local",
      passwordHash: hashPassword("Pizza12345!"),
      role: "restaurant",
      restaurantId: "rest_pizzaplus",
      createdAt,
    },
    {
      id: "usr_rest_4",
      name: "مدیر غذای خانگی مادر",
      email: "madar@behshahrfood.local",
      passwordHash: hashPassword("Madar12345!"),
      role: "restaurant",
      restaurantId: "rest_madar",
      createdAt,
    },
    {
      id: "usr_rest_5",
      name: "مدیر سوخاری طلایی",
      email: "golden@behshahrfood.local",
      passwordHash: hashPassword("Golden12345!"),
      role: "restaurant",
      restaurantId: "rest_golden",
      createdAt,
    },
    {
      id: "usr_customer",
      name: "مشتری نمونه",
      email: "customer@behshahrfood.local",
      passwordHash: hashPassword("Customer12345!"),
      role: "customer",
      createdAt,
    },
  ];

  const restaurants: Restaurant[] = [
    {
      id: "rest_demo",
      name: "بهشهر برگر",
      ownerId: "usr_restaurant",
      isOpen: true,
      approved: true,
      featured: true,
      category: "فست فود",
      address: "بهشهر، خیابان امام",
      description:
        "انواع برگرهای دست‌ساز با گوشت تازه، نان روز و سس‌های اختصاصی.",
      image: images.burger,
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
      description:
        "محیطی دلنشین با غذاهای ایرانی، نوشیدنی‌های گرم و دسرهای تازه.",
      image: images.cappuccino,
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
      description:
        "پیتزاهای تنوری با پنیر موزارلا، مواد اولیه تازه و خمیر مخصوص.",
      image: images.pizza,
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
      description:
        "غذاهای اصیل ایرانی با عطر و طعم غذای خانگی و مواد اولیه روز.",
      image: images.persianFood,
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
      description:
        "مرغ سوخاری ترد، فیله‌های مزه‌دار و ساندویچ‌های خوشمزه.",
      image: images.chicken,
    },
  ];

  const foods: Food[] = [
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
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
      createdAt,
    },
  ];

  return {
    users,
    restaurants,
    orders: [],
    foods,
    addresses: [],
    favorites: {},
    invoices: [],
  };
}

/**
 * اطلاعات پیش‌فرض را به دیتابیس موجود اضافه می‌کند.
 * فقط عکس‌های پیش‌فرض قدیمی تغییر می‌کنند.
 * عکس‌های آپلودی کاربران و رستوران‌ها دست‌نخورده باقی می‌مانند.
 */
async function addDefaultData(database: Database): Promise<Database> {
  const defaults = await seed();

  for (const user of defaults.users) {
    if (!database.users.some((item) => item.id === user.id)) {
      database.users.push(user);
    }
  }

  for (const restaurant of defaults.restaurants) {
    const existing = database.restaurants.find(
      (item) => item.id === restaurant.id,
    );

    if (!existing) {
      database.restaurants.push(restaurant);
    } else {
      Object.assign(existing, {
        description: existing.description || restaurant.description,
        category: existing.category || restaurant.category,
        address: existing.address || restaurant.address,
        approved: existing.approved ?? restaurant.approved,
        featured: existing.featured ?? restaurant.featured,
      });

      // فقط عکس قدیمی Unsplash جایگزین می‌شود.
      if (
        existing.image?.includes("images.unsplash.com") ||
        !existing.image
      ) {
        existing.image = restaurant.image;
      }
    }
  }

  for (const food of defaults.foods) {
    const existing = database.foods.find(
      (item) => item.id === food.id,
    );

    if (!existing) {
      database.foods.push(food);
    } else if (
      existing.image?.includes("images.unsplash.com") ||
      !existing.image
    ) {
      // عکس‌های آپلودشده یا عکس‌های سفارشی تغییر نمی‌کنند.
      existing.image = food.image;
    }
  }

  return database;
}

export async function readDatabase(): Promise<Database> {
  await mkdir(directory, { recursive: true });

  try {
    const parsed = JSON.parse(
      await readFile(databaseFile, "utf8"),
    ) as Partial<Database>;

    const database: Database = {
      users: parsed.users || [],
      restaurants: parsed.restaurants || [],
      orders: parsed.orders || [],
      foods: parsed.foods || [],
      addresses: parsed.addresses || [],
      favorites: parsed.favorites || {},
      invoices: parsed.invoices || [],
    };

    await addDefaultData(database);
    await writeDatabase(database);

    return database;
  } catch {
    const initial = await seed();
    await writeDatabase(initial);
    return initial;
  }
}

export async function writeDatabase(database: Database) {
  await mkdir(directory, { recursive: true });
  await writeFile(databaseFile, JSON.stringify(database, null, 2), "utf8");
}

export function createId(prefix: string) {
  return `${prefix}_${randomUUID()}`;
}

export function makePasswordHash(password: string) {
  return hashPassword(password);
}

export function verifyPassword(password: string, hash: string) {
  const candidate = Buffer.from(hashPassword(password), "hex");
  const expected = Buffer.from(hash, "hex");

  return (
    candidate.length === expected.length &&
    timingSafeEqual(candidate, expected)
  );
}
