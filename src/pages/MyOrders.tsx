"use client";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "../lib/navigation";
import {
  Search,
  ShoppingBag,
  Clock,
  CheckCircle2,
  XCircle,
  ChefHat,
  Bike,
  ChevronLeft,
  ChevronDown,
  RotateCcw,
  X,
  MapPin,
  Phone,
  CalendarDays,
  ReceiptText,
  PackageCheck,
} from "lucide-react";

import { useCart } from "../contexts/CartContext";
import type { FoodItem } from "../components/home/FoodDetailModal";

type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "delivering"
  | "delivered"
  | "cancelled";

type OrderItem = {
  food: FoodItem;
  quantity: number;
};

type Order = {
  id: string;
  restaurant: string;
  date: string;
  time: string;
  status: OrderStatus;
  items: OrderItem[];
  address: string;
  phone: string;
  deliveryPrice: number;
  paymentMethod: string;
};

const sampleFood = (
  id: number,
  name: string,
  restaurant: string,
  price: number,
  image: string,
): FoodItem => ({
  id,
  name,
  restaurant,
  description: "یک غذای خوشمزه و تازه با مواد اولیه باکیفیت.",
  rating: "4.8",
  price,
  originalPrice: 0,
  discount: "",
  image,
});

const demoOrders: Order[] = [
  {
    id: "BF-1025",
    restaurant: "برگرلند",
    date: "۱۴۰۵/۰۹/۲۰",
    time: "۲۰:۳۰",
    status: "preparing",
    items: [
      {
        food: sampleFood(
          9001,
          "چیزبرگر مخصوص",
          "برگرلند",
          280000,
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
        ),
        quantity: 2,
      },
      {
        food: sampleFood(
          9002,
          "سیب‌زمینی سرخ‌کرده",
          "برگرلند",
          80000,
          "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
        ),
        quantity: 1,
      },
    ],
    address: "بهشهر، خیابان امام، کوچه نمونه، پلاک ۱۲",
    phone: "۰۹۱۲۱۲۳۴۵۶۷",
    deliveryPrice: 20000,
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: "BF-1024",
    restaurant: "پیتزا پلاس",
    date: "۱۴۰۵/۰۹/۱۸",
    time: "۱۹:۱۵",
    status: "delivered",
    items: [
      {
        food: sampleFood(
          9003,
          "پیتزا مخصوص",
          "پیتزا پلاس",
          420000,
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
        ),
        quantity: 1,
      },
      {
        food: sampleFood(
          9004,
          "نوشابه",
          "پیتزا پلاس",
          35000,
          "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500",
        ),
        quantity: 2,
      },
    ],
    address: "بهشهر، بلوار خلیج فارس، پلاک ۲۵",
    phone: "۰۹۱۲۱۲۳۴۵۶۷",
    deliveryPrice: 25000,
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: "BF-1023",
    restaurant: "کباب سرای سنتی",
    date: "۱۴۰۵/۰۹/۱۵",
    time: "۱۴:۰۰",
    status: "delivered",
    items: [
      {
        food: sampleFood(
          9005,
          "کوبیده مخصوص",
          "کباب سرای سنتی",
          320000,
          "https://images.unsplash.com/photo-1544025162-d76694265947?w=500",
        ),
        quantity: 2,
      },
    ],
    address: "بهشهر، خیابان شهید رجایی، پلاک ۸",
    phone: "۰۹۱۲۱۲۳۴۵۶۷",
    deliveryPrice: 20000,
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: "BF-1022",
    restaurant: "فست فود آریا",
    date: "۱۴۰۵/۰۹/۱۲",
    time: "۲۱:۰۰",
    status: "cancelled",
    items: [
      {
        food: sampleFood(
          9006,
          "ساندویچ مرغ",
          "فست فود آریا",
          190000,
          "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=500",
        ),
        quantity: 1,
      },
    ],
    address: "بهشهر، خیابان شهدا، پلاک ۱۰",
    phone: "۰۹۱۲۱۲۳۴۵۶۷",
    deliveryPrice: 20000,
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: "BF-1021",
    restaurant: "پیتزا پلاس",
    date: "۱۴۰۵/۰۹/۱۰",
    time: "۱۸:۴۵",
    status: "delivered",
    items: [
      {
        food: sampleFood(
          9007,
          "پیتزا پپرونی",
          "پیتزا پلاس",
          390000,
          "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500",
        ),
        quantity: 1,
      },
    ],
    address: "بهشهر، خیابان امام، کوچه نمونه",
    phone: "۰۹۱۲۱۲۳۴۵۶۷",
    deliveryPrice: 25000,
    paymentMethod: "پرداخت آنلاین",
  },
];

const statusInfo: Record<
  OrderStatus,
  { label: string; color: string; icon: typeof Clock }
> = {
  pending: {
    label: "در انتظار تأیید",
    color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    icon: Clock,
  },
  confirmed: {
    label: "تأیید شده",
    color: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    icon: CheckCircle2,
  },
  preparing: {
    label: "در حال آماده‌سازی",
    color: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    icon: ChefHat,
  },
  delivering: {
    label: "در حال ارسال",
    color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    icon: Bike,
  },
  delivered: {
    label: "تحویل‌شده",
    color: "text-green-400 bg-green-400/10 border-green-400/20",
    icon: PackageCheck,
  },
  cancelled: {
    label: "لغوشده",
    color: "text-red-400 bg-red-400/10 border-red-400/20",
    icon: XCircle,
  },
};

const filters = [
  { id: "all", label: "همه سفارش‌ها" },
  { id: "active", label: "در جریان" },
  { id: "delivered", label: "تحویل‌شده" },
  { id: "cancelled", label: "لغوشده" },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function getOrderTotal(order: Order) {
  const foodTotal = order.items.reduce(
    (sum, item) => sum + item.food.price * item.quantity,
    0,
  );

  return foodTotal + order.deliveryPrice;
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const info = statusInfo[status];
  const Icon = info.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-[11px] ${info.color}`}
    >
      <Icon size={14} className="sm:h-[14px] sm:w-[14px]" />
      {info.label}
    </span>
  );
}

function OrderTimeline({ status }: { status: OrderStatus }) {
  const steps = [
    { title: "ثبت سفارش", icon: ReceiptText },
    { title: "تأیید سفارش", icon: CheckCircle2 },
    { title: "آماده‌سازی", icon: ChefHat },
    { title: "تحویل به پیک", icon: Bike },
    { title: "تحویل سفارش", icon: PackageCheck },
  ];

  const activeIndex: Record<OrderStatus, number> = {
    pending: 0,
    confirmed: 1,
    preparing: 2,
    delivering: 3,
    delivered: 4,
    cancelled: -1,
  };

  if (status === "cancelled") {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4">
        <div className="flex items-center gap-2 text-sm font-bold text-red-400">
          <XCircle size={18} />
          این سفارش لغو شده است.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const completed = index <= activeIndex[status];
        const current = index === activeIndex[status];

        return (
          <div key={step.title} className="flex items-center gap-3">
            <div
              className={`flex size-9 shrink-0 items-center justify-center rounded-full border ${
                completed
                  ? "border-orange-500 bg-orange-500/15 text-orange-400"
                  : "border-white/10 bg-white/[0.03] text-gray-600"
              }`}
            >
              <Icon size={17} />
            </div>

            <div className="flex-1">
              <p
                className={`text-sm font-bold ${
                  completed ? "text-white" : "text-gray-600"
                }`}
              >
                {step.title}
              </p>
              {current && (
                <p className="mt-1 text-[11px] text-orange-400">
                  مرحله فعلی سفارش
                </p>
              )}
            </div>

            {completed && <CheckCircle2 size={16} className="text-green-400" />}
          </div>
        );
      })}
    </div>
  );
}

function OrderDetails({
  order,
  onClose,
}: {
  order: Order;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-label="جزئیات سفارش"
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#1d1d1d] p-3 shadow-2xl sm:max-h-[90vh] sm:rounded-3xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-gray-300 transition hover:bg-red-500 hover:text-white sm:size-9"
        >
          <X size={19} />
        </button>

        <div className="mb-5 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 sm:size-11">
            <ReceiptText size={21} className="sm:h-[23px] sm:w-[23px]" />
          </div>
          <div>
            <h2 className="text-base font-black text-white sm:text-lg">
              جزئیات سفارش
            </h2>
            <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
              شماره سفارش: {order.id}
            </p>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:mb-5 sm:gap-3">
          <div>
            <p className="text-[11px] text-gray-500 sm:text-xs">رستوران</p>
            <p className="mt-1 text-sm font-bold text-white sm:text-base">
              {order.restaurant}
            </p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <h3 className="mb-3 text-[13px] font-black text-white sm:text-sm">
          اقلام سفارش
        </h3>

        <div className="space-y-3">
          {order.items.map((item) => (
            <div
              key={item.food.id}
              className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-2 sm:gap-3 sm:p-2.5"
            >
              <img
                src={item.food.image}
                alt={item.food.name}
                className="size-14 rounded-lg object-cover sm:size-16"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-bold text-white sm:text-sm">
                  {item.food.name}
                </p>
                <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                  تعداد: {formatPrice(item.quantity)}
                </p>
              </div>
              <p className="shrink-0 text-[11px] font-bold text-orange-400 sm:text-xs">
                {formatPrice(item.food.price * item.quantity)} تومان
              </p>
            </div>
          ))}
        </div>

        <div className="my-5 border-t border-white/10" />

        <h3 className="mb-3 text-[13px] font-black text-white sm:text-sm">
          مراحل سفارش
        </h3>
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 sm:p-4">
          <OrderTimeline status={order.status} />
        </div>

        <div className="my-5 border-t border-white/10" />

        <h3 className="mb-3 text-[13px] font-black text-white sm:text-sm">
          اطلاعات تحویل
        </h3>

        <div className="space-y-3 text-[11px] leading-6 text-gray-400 sm:text-xs">
          <div className="flex items-start gap-2">
            <MapPin size={16} className="shrink-0 text-orange-400" />
            <span>{order.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={15} className="text-orange-400" />
            <span>{order.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays size={15} className="text-orange-400" />
            <span>
              {order.date} - ساعت {order.time}
            </span>
          </div>
        </div>

        <div className="my-5 border-t border-white/10" />

        <div className="space-y-3 text-[13px] sm:text-sm">
          <div className="flex justify-between text-gray-400">
            <span>هزینه ارسال</span>
            <span>{formatPrice(order.deliveryPrice)} تومان</span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span>روش پرداخت</span>
            <span>{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-4 font-black text-white">
            <span>مبلغ نهایی</span>
            <span className="text-orange-400">
              {formatPrice(getOrderTotal(order))} تومان
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 h-12 w-full rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold text-white transition hover:bg-white/10 sm:mt-6 sm:h-12 sm:text-sm"
        >
          بستن جزئیات
        </button>
      </div>
    </div>
  );
}

function MyOrders() {
  const navigate = useNavigate();
  const { items: cartItems, addItem } = useCart();

  const [orders] = useState<Order[]>(demoOrders);
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState("");

  const activeCount = orders.filter(
    (order) => !["delivered", "cancelled"].includes(order.status),
  ).length;

  const deliveredCount = orders.filter(
    (order) => order.status === "delivered",
  ).length;

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.restaurant.toLowerCase().includes(search.toLowerCase());

      let matchesFilter = true;

      if (activeFilter === "active") {
        matchesFilter = !["delivered", "cancelled"].includes(order.status);
      } else if (activeFilter === "delivered") {
        matchesFilter = order.status === "delivered";
      } else if (activeFilter === "cancelled") {
        matchesFilter = order.status === "cancelled";
      }

      return matchesSearch && matchesFilter;
    });
  }, [orders, search, activeFilter]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const handleReorder = (order: Order) => {
    const currentRestaurant = cartItems[0]?.food.restaurant;

    if (currentRestaurant && currentRestaurant !== order.restaurant) {
      showToast(
        `سبد خرید شما متعلق به ${currentRestaurant} است. ابتدا سبد خرید را خالی کنید.`,
      );
      return;
    }

    for (const item of order.items) {
      const added = addItem(item.food, item.quantity);

      if (!added) {
        showToast("افزودن سفارش به سبد خرید انجام نشد.");
        return;
      }
    }

    showToast("غذاهای سفارش به سبد خرید اضافه شدند.");
    navigate("/cart");
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#111111] px-3 pb-8 pt-5 text-white sm:px-6 sm:pb-10 sm:pt-7 lg:px-8 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* عنوان صفحه */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-7 sm:gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-bold text-orange-400 sm:text-xs">
              <span className="size-1.5 rounded-full bg-orange-500" />
              پنل کاربری بهشهر فود
            </div>
            <h1 className="text-xl font-black sm:text-3xl">سفارش‌های من</h1>
            <p className="mt-2 text-[11px] leading-6 text-gray-500 sm:text-sm">
              سفارش‌های قبلی و وضعیت سفارش‌های خود را مدیریت کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/restaurants")}
            className="flex h-12 items-center gap-2 rounded-xl bg-orange-500 px-4 text-sm font-black text-black transition hover:bg-orange-400 sm:h-11 sm:px-4 sm:text-sm"
          >
            <ShoppingBag size={16} className="sm:h-[17px] sm:w-[17px]" />
            سفارش غذای جدید
          </button>
        </div>

        {/* آمار سفارش‌ها */}
        <div className="mb-6 grid grid-cols-2 gap-2.5 sm:mb-7 sm:gap-3 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.07] bg-[#1b1b1b] p-3 sm:p-5">
            <div className="mb-2.5 flex size-9 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 sm:mb-3 sm:size-10">
              <ShoppingBag size={18} className="sm:h-5 sm:w-5" />
            </div>
            <p className="text-xl font-black text-white sm:text-2xl">
              {formatPrice(orders.length)}
            </p>
            <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
              همه سفارش‌ها
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#1b1b1b] p-3 sm:p-5">
            <div className="mb-2.5 flex size-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 sm:mb-3 sm:size-10">
              <Clock size={18} className="sm:h-5 sm:w-5" />
            </div>
            <p className="text-xl font-black text-white sm:text-2xl">
              {formatPrice(activeCount)}
            </p>
            <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
              در جریان
            </p>
          </div>

          <div className="col-span-2 rounded-2xl border border-white/[0.07] bg-[#1b1b1b] p-3 sm:p-5 lg:col-span-1">
            <div className="mb-2.5 flex size-9 items-center justify-center rounded-xl bg-green-500/10 text-green-400 sm:mb-3 sm:size-10">
              <CheckCircle2 size={18} className="sm:h-5 sm:w-5" />
            </div>
            <p className="text-xl font-black text-white sm:text-2xl">
              {formatPrice(deliveredCount)}
            </p>
            <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
              تحویل‌شده
            </p>
          </div>
        </div>

        {/* جست‌وجو و فیلتر */}
        <div className="mb-6 rounded-2xl border border-white/[0.07] bg-[#1b1b1b] p-2.5 sm:p-4">
          <div className="relative mb-4">
            <Search
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جست‌وجو بر اساس شماره سفارش یا نام رستوران..."
              className="h-11 w-full rounded-xl border border-white/[0.08] bg-[#111111] pr-11 pl-3 text-[12px] text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/50 sm:h-12 sm:pl-4 sm:text-sm"
            />
          </div>

          <div className="flex flex-nowrap touch-pan-x gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:pb-1">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`h-11 shrink-0 whitespace-nowrap rounded-xl px-4 text-[13px] font-bold transition sm:h-10 sm:px-4 sm:py-2.5 sm:text-xs ${
                  activeFilter === filter.id
                    ? "bg-orange-500 text-black"
                    : "border border-white/[0.08] bg-white/[0.03] text-gray-400 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* فهرست سفارش‌ها */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[15px] font-black sm:text-lg">فهرست سفارش‌ها</h2>
          <span className="text-[11px] text-gray-500 sm:text-xs">
            {formatPrice(filteredOrders.length)} سفارش
          </span>
        </div>

        {filteredOrders.length > 0 ? (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <article
                key={order.id}
                className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#1b1b1b] transition hover:border-white/[0.13]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.07] p-3 sm:gap-3 sm:p-4 sm:px-5">
                  <div>
                    <h3 className="text-sm font-black text-white sm:text-base">
                      {order.restaurant}
                    </h3>
                    <p className="mt-1 text-[10px] text-gray-500 sm:text-[11px]">
                      شماره سفارش: {order.id}
                    </p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                <div className="p-3 sm:p-5">
                  <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-gray-500 sm:gap-x-5 sm:text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays
                        size={12}
                        className="sm:h-[14px] sm:w-[14px]"
                      />
                      {order.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} className="sm:h-[14px] sm:w-[14px]" />
                      ساعت {order.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <ShoppingBag
                        size={12}
                        className="sm:h-[14px] sm:w-[14px]"
                      />
                      {formatPrice(
                        order.items.reduce(
                          (sum, item) => sum + item.quantity,
                          0,
                        ),
                      )}{" "}
                      قلم
                    </span>
                  </div>

                  <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
                    {order.items.map((item) => (
                      <div
                        key={item.food.id}
                        className="relative size-[68px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#111111] sm:size-[76px]"
                      >
                        <img
                          src={item.food.image}
                          alt={item.food.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-1 left-1 rounded-md bg-black/80 px-1.5 py-0.5 text-[9px] font-bold text-white sm:text-[10px]">
                          {formatPrice(item.quantity)} عدد
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 sm:pt-4">
                    <div>
                      <p className="text-[10px] text-gray-500 sm:text-[11px]">
                        مبلغ نهایی
                      </p>
                      <p className="mt-1 text-sm font-black text-orange-400 sm:text-base">
                        {formatPrice(getOrderTotal(order))}
                        <span className="mr-1 text-[9px] font-normal text-gray-500 sm:text-[10px]">
                          تومان
                        </span>
                      </p>
                    </div>

                    <div className="flex w-full gap-2 sm:w-auto">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-[13px] font-bold text-gray-300 transition hover:bg-white/10 hover:text-white sm:h-10 sm:flex-none sm:text-[11px]"
                      >
                        جزئیات سفارش
                        <ChevronLeft
                          size={14}
                          className="sm:h-[15px] sm:w-[15px]"
                        />
                      </button>

                      {order.status !== "cancelled" && (
                        <button
                          type="button"
                          onClick={() => handleReorder(order)}
                          className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3 text-[13px] font-black text-black transition hover:bg-orange-400 sm:h-10 sm:flex-none sm:text-[11px]"
                        >
                          <RotateCcw
                            size={13}
                            className="sm:h-[14px] sm:w-[14px]"
                          />
                          سفارش مجدد
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-white/[0.07] bg-[#1b1b1b] px-4 py-8 text-center sm:min-h-[300px] sm:px-5 sm:py-10">
            <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
              <ShoppingBag size={30} />
            </div>
            <h3 className="text-[15px] font-black text-white sm:text-base">
              سفارشی پیدا نشد!
            </h3>
            <p className="mt-2 max-w-sm text-[11px] leading-6 text-gray-500 sm:text-xs">
              {search
                ? "سفارشی با این عبارت پیدا نکردیم. عبارت دیگری امتحان کنید."
                : "در این دسته‌بندی هنوز سفارشی ندارید."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveFilter("all");
              }}
              className="mt-5 flex h-12 items-center gap-2 rounded-xl border border-white/10 px-4 text-[13px] font-bold text-gray-300 transition hover:border-orange-500/40 hover:text-orange-400 sm:h-10 sm:px-4 sm:text-xs"
            >
              <RotateCcw size={13} className="sm:h-[14px] sm:w-[14px]" />
              نمایش همه سفارش‌ها
            </button>
          </div>
        )}

        {/* توضیح پایین صفحه */}
        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-orange-500/15 bg-orange-500/[0.04] p-3 sm:mt-7 sm:gap-3 sm:p-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
            <Phone size={17} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-white sm:text-xs">
              نیاز به راهنمایی دارید؟
            </p>
            <p className="mt-1 text-[10px] leading-6 text-gray-500 sm:text-[11px]">
              برای پیگیری سفارش یا دریافت راهنمایی می‌توانید با پشتیبانی بهشهر
              فود تماس بگیرید.
            </p>
          </div>
        </div>
      </div>

      {/* پیام کوتاه */}
      {toast && (
        <div className="fixed bottom-20 left-3 right-3 z-[150] mx-auto max-w-md rounded-xl border border-orange-500/20 bg-[#242424] px-3 py-2.5 text-center text-[11px] font-bold leading-6 text-white shadow-2xl sm:left-4 sm:right-4 sm:px-4 sm:py-3 sm:text-xs lg:bottom-6">
          {toast}
        </div>
      )}

      {/* پنجره جزئیات */}
      {selectedOrder && (
        <OrderDetails
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
}

export default MyOrders;
