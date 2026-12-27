import type { MenuFood } from "../components/home/RestaurantMenuModal";

export type RestaurantInfo = {
  id: number;
  name: string;
  category: string;
  rating: string;
  deliveryTime: string;
  deliveryCost: string;
  image: string;
  discount: string;
  isOpen: boolean;
};

export type RestaurantMenuData = {
  restaurant: RestaurantInfo;
  foods: MenuFood[];
};

export const restaurantMenus: RestaurantMenuData[] = [
  {
    restaurant: {
      id: 1,
      name: "فست فود نمونه",
      category: "برگر، پیتزا و ساندویچ",
      rating: "4.8",
      deliveryTime: "۳۰ تا ۴۵ دقیقه",
      deliveryCost: "هزینه ارسال متغیر",
      image:
        "https://cdn.stocksnap.io/img-thumbs/960w/restaurant-bar_THXU08ODDE.jpg",
      discount: "۱۵٪ تخفیف",
      isOpen: true,
    },
    foods: [
      {
        id: 101,
        name: "برگر مخصوص بهشهر",
        description: "گوشت تازه، پنیر گودا، کاهو، گوجه و سس مخصوص",
        category: "برگر",
        price: 185000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/burger-food_G18SFOEWW4.jpg",
        rating: "4.9",
        popular: true,
      },
      {
        id: 102,
        name: "چیزبرگر دوبل",
        description: "دو لایه گوشت، پنیر ورقه‌ای و سس مخصوص",
        category: "برگر",
        price: 235000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/hamburger-dinner_7QH4K6AESO.jpg",
        rating: "4.8",
      },
      {
        id: 103,
        name: "پیتزای پپرونی",
        description: "پپرونی، پنیر موزارلا، قارچ و سس مخصوص",
        category: "پیتزا",
        price: 275000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/pizza-food_R926LU1YEA.jpg",
        rating: "4.9",
        popular: true,
      },
      {
        id: 104,
        name: "پیتزای مخصوص",
        description: "ترکیبی از گوشت، مرغ، قارچ، فلفل دلمه‌ای و پنیر",
        category: "پیتزا",
        price: 310000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/pizza-cheese_13DA5BCDFE.jpg",
        rating: "4.7",
      },
      {
        id: 105,
        name: "ساندویچ مرغ",
        description: "مرغ گریل‌شده، کاهو، گوجه و سس ویژه",
        category: "ساندویچ",
        price: 165000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/food-sandwich_K5T076FWTJ.jpg",
        rating: "4.6",
      },
      {
        id: 106,
        name: "مرغ سوخاری ویژه",
        description: "مرغ سوخاری ترد همراه با سیب‌زمینی",
        category: "سوخاری",
        price: 210000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/grilled-chicken_ZKP84YCBWQ.jpg",
        rating: "4.8",
        popular: true,
      },
      {
        id: 107,
        name: "نوشابه خنک",
        description: "نوشیدنی خنک",
        category: "نوشیدنی",
        price: 25000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/smoothie-beverage_2BJ7XE7RZK.jpg",
        rating: "4.5",
      },
    ],
  },

  {
    restaurant: {
      id: 2,
      name: "کبابی نمونه",
      category: "کباب و غذای ایرانی",
      rating: "4.7",
      deliveryTime: "۲۵ تا ۴۰ دقیقه",
      deliveryCost: "هزینه ارسال متغیر",
      image:
        "https://cdn.stocksnap.io/img-thumbs/960w/kabob-skewers_LVXXHV4D98.jpg",
      discount: "",
      isOpen: true,
    },
    foods: [
      {
        id: 201,
        name: "کوبیده مخصوص",
        description: "دو سیخ کباب کوبیده تازه همراه برنج ایرانی",
        category: "کباب",
        price: 290000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/kabob-skewers_LVXXHV4D98.jpg",
        rating: "4.9",
        popular: true,
      },
      {
        id: 202,
        name: "جوجه کباب زعفرانی",
        description: "جوجه تازه مزه‌دار شده با زعفران و برنج",
        category: "کباب",
        price: 320000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/grilled-chicken_ZKP84YCBWQ.jpg",
        rating: "4.8",
      },
      {
        id: 203,
        name: "چلوکباب سلطانی",
        description: "ترکیب کباب برگ و کوبیده همراه برنج",
        category: "کباب",
        price: 450000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/kabob-skewers_LVXXHV4D98.jpg",
        rating: "4.9",
      },
      {
        id: 204,
        name: "دوغ محلی",
        description: "دوغ خنک و تازه",
        category: "نوشیدنی",
        price: 30000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/smoothie-beverage_2BJ7XE7RZK.jpg",
        rating: "4.6",
      },
    ],
  },

  {
    restaurant: {
      id: 3,
      name: "رستوران نمونه",
      category: "غذای ایرانی و سنتی",
      rating: "4.9",
      deliveryTime: "۳۰ تا ۵۰ دقیقه",
      deliveryCost: "هزینه ارسال متغیر",
      image:
        "https://cdn.stocksnap.io/img-thumbs/960w/inside-restaurant_FZ0NEWUBW5.jpg",
      discount: "۱۰٪ تخفیف",
      isOpen: true,
    },
    foods: [
      {
        id: 301,
        name: "زرشک پلو با مرغ",
        description: "مرغ زعفرانی همراه زرشک پلو",
        category: "غذای ایرانی",
        price: 260000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/grilled-chicken_ZKP84YCBWQ.jpg",
        rating: "4.9",
        popular: true,
      },
      {
        id: 302,
        name: "قورمه سبزی",
        description: "خورشت قورمه سبزی جاافتاده همراه برنج ایرانی",
        category: "غذای ایرانی",
        price: 230000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/food-sandwich_K5T076FWTJ.jpg",
        rating: "4.8",
      },
      {
        id: 303,
        name: "سالاد فصل",
        description: "ترکیب سبزیجات تازه و سس مخصوص",
        category: "سالاد",
        price: 85000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/food-sandwich_K5T076FWTJ.jpg",
        rating: "4.6",
      },
      {
        id: 304,
        name: "کیک شکلاتی",
        description: "کیک شکلاتی تازه با روکش شکلات",
        category: "دسر",
        price: 95000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/pizza-cheese_13DA5BCDFE.jpg",
        rating: "4.8",
      },
    ],
  },

  {
    restaurant: {
      id: 4,
      name: "کافه نمونه",
      category: "کافه و فست فود",
      rating: "4.6",
      deliveryTime: "۲۰ تا ۳۵ دقیقه",
      deliveryCost: "هزینه ارسال متغیر",
      image:
        "https://cdn.stocksnap.io/img-thumbs/960w/cafe-table_COLNBLKDRA.jpg",
      discount: "",
      isOpen: false,
    },
    foods: [
      {
        id: 401,
        name: "ساندویچ ویژه کافه",
        description: "ساندویچ مرغ و پنیر با سبزیجات تازه",
        category: "ساندویچ",
        price: 175000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/food-sandwich_K5T076FWTJ.jpg",
        rating: "4.7",
      },
      {
        id: 402,
        name: "آیس کافی",
        description: "قهوه سرد همراه شیر و یخ",
        category: "نوشیدنی",
        price: 90000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/smoothie-beverage_2BJ7XE7RZK.jpg",
        rating: "4.8",
        popular: true,
      },
      {
        id: 403,
        name: "بستنی شکلاتی",
        description: "بستنی شکلاتی خوشمزه",
        category: "بستنی",
        price: 75000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/pizza-cheese_13DA5BCDFE.jpg",
        rating: "4.7",
      },
      {
        id: 404,
        name: "چیزکیک",
        description: "چیزکیک تازه با سس مخصوص",
        category: "دسر",
        price: 110000,
        image:
          "https://cdn.stocksnap.io/img-thumbs/960w/pizza-cheese_13DA5BCDFE.jpg",
        rating: "4.9",
      },
    ],
  },
];
