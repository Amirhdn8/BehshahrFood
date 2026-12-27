"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Link } from "../lib/navigation";
import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft } from "lucide-react";
import { useCart } from "../contexts/CartContext";

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function Cart() {
  const { items, totalQuantity, subtotal, updateQuantity, removeItem, clearCart } =
    useCart();
  const router = useRouter();
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [checkoutError, setCheckoutError] = useState("");
  const [checkoutBusy, setCheckoutBusy] = useState(false);

  async function submitOrder() {
    setCheckoutError("");
    if (address.trim().length < 8) {
      setCheckoutError("لطفاً نشانی کامل تحویل را وارد کنید.");
      return;
    }
    setCheckoutBusy(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId: "rest_demo",
          address: address.trim() + (description.trim() ? ` | توضیحات: ${description.trim()}` : ""),
          items: items.map(({ food, quantity }) => ({
            name: food.name, quantity, unitPrice: food.price,
          })),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "ثبت سفارش ناموفق بود.");
      clearCart();
      router.push("/customer-panel");
    } catch (error) {
      const message = error instanceof Error ? error.message : "خطای ثبت سفارش";
      setCheckoutError(message);
      if (message.includes("وارد حساب")) router.push("/login");
    } finally {
      setCheckoutBusy(false);
    }
  }

  // رفتن خودکار به بالای صفحه هنگام ورود به سبد خرید
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  if (items.length === 0) {
    return (
      <section className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 sm:mb-5 sm:size-24">
          <ShoppingCart size={28} className="sm:hidden" />
          <ShoppingCart size={42} className="hidden sm:block" />
        </div>

        <h1 className="text-2xl font-black text-white">سبد خریدت خالیه!</h1>

        <p className="mt-3 text-sm text-gray-400">
          هنوز غذایی به سبد خریدت اضافه نکردی.
        </p>

        <Link
          to="/"
          className="mt-5 flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-black transition hover:bg-orange-400 sm:mt-7 sm:gap-2 sm:rounded-xl sm:px-6 sm:py-3 sm:text-sm"
        >
          مشاهده غذاها
          <ArrowLeft size={14} className="sm:h-[17px] sm:w-[17px]" />
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto min-h-[70vh] max-w-[1100px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-7">
        <span className="text-xs font-bold tracking-widest text-orange-400">
          BEHSHAHR FOOD
        </span>

        <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
          سبد خرید من
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          {formatPrice(totalQuantity)} عدد غذا در سبد خرید
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-4 sm:p-5">
            <p className="mb-4 text-xs text-gray-500">رستوران انتخاب‌شده</p>
            <h2 className="text-lg font-black text-white">
              {items[0].food.restaurant}
            </h2>
          </div>

          {items.map(({ food, quantity }) => (
            <article
              key={food.id}
              className="flex gap-3 rounded-2xl border border-white/[0.08] bg-[#1a1a1a] p-3 sm:gap-5 sm:p-4"
            >
              <img
                src={food.image}
                alt={food.name}
                className="size-24 shrink-0 rounded-xl object-cover sm:size-28"
              />

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-black text-white sm:text-base">
                      {food.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {formatPrice(food.price)} تومان
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(food.id)}
                    aria-label="حذف غذا"
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400 transition hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-orange-400">
                    {formatPrice(food.price * quantity)} تومان
                  </span>

                  <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(food.id, quantity - 1)}
                      aria-label="کم کردن تعداد"
                      className="flex size-7 items-center justify-center rounded-md bg-white/[0.06] text-white hover:bg-orange-500 hover:text-black"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="min-w-5 text-center text-xs font-bold text-white">
                      {formatPrice(quantity)}
                    </span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(food.id, quantity + 1)}
                      aria-label="زیاد کردن تعداد"
                      className="flex size-7 items-center justify-center rounded-md bg-white/[0.06] text-white hover:bg-orange-500 hover:text-black"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-4">
            <label
              htmlFor="order-description"
              className="mb-3 block text-sm font-bold text-white"
            >
              توضیحات سفارش
              <span className="mr-2 text-xs font-normal text-gray-500">
                (اختیاری)
              </span>
            </label>

            <textarea
              id="order-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              placeholder="مثلاً لطفاً سس جداگانه ارسال شود..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#111111] p-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/50"
            />
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 lg:sticky lg:top-28">
          <h2 className="mb-5 text-lg font-black text-white">خلاصه سفارش</h2>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>تعداد محصولات</span>
              <span>{formatPrice(totalQuantity)} عدد</span>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>جمع غذاها</span>
              <span>{formatPrice(subtotal)} تومان</span>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>هزینه ارسال</span>
              <span className="text-xs">پس از تعیین آدرس</span>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-white">جمع فعلی سفارش</span>
                <span className="text-lg font-black text-orange-400">
                  {formatPrice(subtotal)} تومان
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-6 text-gray-500">
                هزینه ارسال پس از مشخص شدن آدرس و شرایط رستوران محاسبه می‌شود.
              </p>
            </div>
          </div>

          <label htmlFor="delivery-address" className="mt-5 block text-xs font-bold text-gray-300">نشانی تحویل</label>
          <textarea id="delivery-address" value={address} onChange={(event) => setAddress(event.target.value)} rows={3} placeholder="شهر، خیابان، کوچه، پلاک…" className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#111] p-3 text-sm text-white outline-none focus:border-orange-500/60" />
          {checkoutError && <p role="alert" className="mt-3 text-xs leading-6 text-red-300">{checkoutError}</p>}
          <button
            type="button"
            onClick={() => void submitOrder()}
            disabled={checkoutBusy}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg bg-orange-500 px-2.5 py-2 text-black transition hover:bg-orange-400 disabled:opacity-50 sm:mt-6 sm:gap-2 sm:rounded-xl sm:px-4 sm:py-3.5"
          >
            <span className="text-[10px] font-black sm:text-sm">
              {checkoutBusy ? "در حال ثبت سفارش…" : "ادامه و ثبت سفارش"}
            </span>
            <ArrowLeft size={13} className="sm:h-[17px] sm:w-[17px]" />
          </button>
          <p className="mt-3 text-center text-[10px] text-gray-500">
            برای ثبت سفارش باید وارد حساب مشتری شوید.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
