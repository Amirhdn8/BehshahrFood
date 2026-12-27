"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { foodCategories } from "../../../data/foodCategories";

type Food = { id: string; name: string; description: string; category: string; price: number; image: string; isAvailable: boolean };
const empty = { name: "", description: "", category: "", price: "", image: "" };
const money = (n: number) => `${n.toLocaleString("fa-IR")} تومان`;

export default function MenuManager() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");

  async function load() {
    const response = await fetch("/api/restaurant/menu", { cache: "no-store" });
    const data = await response.json();
    if (response.ok) setFoods(data.foods);
    else setError(data.error || "خطا در دریافت منو");
  }
  useEffect(() => { void load(); }, []);

  async function uploadImage(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setError("فقط فایل JPG، PNG یا WEBP مجاز است."); return; }
    if (file.size > 5 * 1024 * 1024) { setError("حجم تصویر نباید بیشتر از ۵ مگابایت باشد."); return; }
    setUploading(true); setError("");
    try {
      const payload = new FormData(); payload.append("file", file);
      const response = await fetch("/api/restaurant/menu/upload", { method: "POST", body: payload });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "آپلود تصویر ناموفق بود.");
      setForm(current => ({ ...current, image: data.image })); setPreview(data.image);
    } catch (err) { setError(err instanceof Error ? err.message : "آپلود تصویر ناموفق بود."); }
    finally { setUploading(false); }
  }

  async function save(event: FormEvent) {
    event.preventDefault(); setError("");
    if (!form.image) { setError("لطفاً تصویر غذا را آپلود کنید."); return; }
    if (!form.category) { setError("لطفاً دسته‌بندی غذا را انتخاب کنید."); return; }
    setBusy(true);
    try {
      const response = await fetch("/api/restaurant/menu", {
        method: editing ? "PATCH" : "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price), id: editing || undefined }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "ذخیره انجام نشد");
      setForm(empty); setEditing(""); setPreview(""); await load();
    } catch (err) { setError(err instanceof Error ? err.message : "ذخیره انجام نشد"); }
    finally { setBusy(false); }
  }

  async function remove(id: string) {
    if (!confirm("این غذا حذف شود؟")) return;
    const response = await fetch(`/api/restaurant/menu?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (response.ok) await load(); else setError("حذف غذا انجام نشد.");
  }
  async function toggle(food: Food) {
    const response = await fetch("/api/restaurant/menu", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: food.id, isAvailable: !food.isAvailable }) });
    if (response.ok) await load(); else setError("تغییر موجودی انجام نشد.");
  }

  return (
    <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <form onSubmit={save} className="h-fit rounded-2xl border border-white/10 bg-[#1a1a1a] p-5">
        <h2 className="mb-4 text-lg font-black">{editing ? "ویرایش غذا" : "افزودن غذای جدید"}</h2>
        <label className="mb-3 block text-sm text-gray-400">نام غذا<input required value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 p-3 text-white" /></label>
        <label className="mb-3 block text-sm text-gray-400">دسته‌بندی<select required value={form.category} onChange={event => setForm({ ...form, category: event.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#111] p-3 text-white"><option value="">انتخاب دسته‌بندی</option>{foodCategories.map(category => <option key={category.id} value={category.title}>{category.title}</option>)}</select></label>
        <label className="mb-3 block text-sm text-gray-400">قیمت به تومان<input required min="1" type="number" value={form.price} onChange={event => setForm({ ...form, price: event.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 p-3 text-white" /></label>
        <label className="mb-3 block text-sm text-gray-400">توضیحات<textarea value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} className="mt-1 min-h-20 w-full rounded-xl border border-white/10 bg-black/20 p-3 text-white" /></label>
        <div className="mb-4">
          <span className="mb-2 block text-sm text-gray-400">تصویر غذا</span>
          <label className="flex cursor-pointer items-center justify-center rounded-xl border border-dashed border-orange-500/50 bg-black/20 px-4 py-4 text-sm text-orange-300 hover:bg-orange-500/10">{uploading ? "در حال آپلود تصویر…" : "انتخاب فایل تصویر از دستگاه"}<input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={uploading} onChange={event => { void uploadImage(event.target.files?.[0]); event.currentTarget.value = ""; }} /></label>
          {(preview || form.image) && <div className="mt-3 flex items-center gap-3"><img src={preview || form.image} alt="پیش‌نمایش غذا" className="size-20 rounded-xl object-cover" /><button type="button" onClick={() => { setForm({ ...form, image: "" }); setPreview(""); }} className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">حذف تصویر</button></div>}
          <p className="mt-2 text-xs text-gray-500">فرمت‌های JPG، PNG و WEBP · حداکثر ۵ مگابایت</p>
        </div>
        {error && <p role="alert" className="mb-3 text-sm text-red-400">{error}</p>}
        <div className="flex gap-2"><button disabled={busy || uploading} className="rounded-xl bg-orange-500 px-5 py-3 font-bold text-black disabled:opacity-50">{busy ? "در حال ذخیره…" : "ذخیره غذا"}</button>{editing && <button type="button" onClick={() => { setEditing(""); setForm(empty); setPreview(""); }} className="rounded-xl bg-white/10 px-4">انصراف</button>}</div>
      </form>
      <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-5"><h2 className="mb-4 text-lg font-black">منوی ثبت‌شده ({foods.length})</h2>{foods.length === 0 ? <p className="py-10 text-center text-gray-500">هنوز غذایی ثبت نشده است.</p> : <div className="space-y-3">{foods.map(food => <article key={food.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 p-4"><div className="flex min-w-0 items-center gap-3">{food.image && <img src={food.image} alt={food.name} className="size-14 rounded-lg object-cover" />}<div><b>{food.name}</b><p className="mt-1 text-xs text-gray-500">{food.category} · {money(food.price)}</p><p className="mt-1 text-xs text-gray-500">{food.isAvailable ? "موجود" : "ناموجود"}</p></div></div><div className="flex gap-2"><button type="button" onClick={() => { setEditing(food.id); setForm({ name: food.name, description: food.description, category: food.category, price: String(food.price), image: food.image }); setPreview(food.image); }} className="rounded-lg bg-white/10 px-3 py-2 text-xs">ویرایش</button><button type="button" onClick={() => void toggle(food)} className="rounded-lg bg-blue-500/15 px-3 py-2 text-xs text-blue-300">تغییر موجودی</button><button type="button" onClick={() => void remove(food.id)} className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">حذف</button></div></article>)}</div>}</div>
    </section>
  );
}
