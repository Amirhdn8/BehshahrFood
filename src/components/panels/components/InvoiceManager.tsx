"use client";
import { useEffect, useState } from "react";

type Invoice = { id: string; orderId: string; restaurantId: string; restaurantName: string; customerName?: string; amount: number; createdAt: string; status: string };
const money = (value: number) => `${value.toLocaleString("fa-IR")} تومان`;
export default function InvoiceManager({ role }: { role: "admin" | "restaurant" }) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    fetch("/api/invoices", { cache: "no-store" }).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "دریافت فاکتورها ناموفق بود.");
      if (active) setInvoices(data.invoices || []);
    }).catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : "خطای دریافت فاکتورها"); });
    return () => { active = false; };
  }, []);
  return <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a]">
    <header className="border-b border-white/10 p-5"><h2 className="font-black">{role === "admin" ? "تمام فاکتورهای خرید" : "فاکتورهای خرید رستوران"}</h2><p className="mt-1 text-xs text-gray-500">{invoices.length.toLocaleString("fa-IR")} فاکتور</p></header>
    {error && <p role="alert" className="p-4 text-sm text-red-400">{error}</p>}
    {!error && invoices.length === 0 && <p className="p-12 text-center text-sm text-gray-500">هنوز فاکتوری ثبت نشده است. فاکتور پس از ثبت سفارش ایجاد می‌شود.</p>}
    {invoices.map((invoice) => <article key={invoice.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] p-5">
      <div><b>{invoice.restaurantName}</b><p className="mt-1 text-xs text-gray-500">شماره فاکتور: {invoice.id}</p><p className="mt-1 text-xs text-gray-500">سفارش: {invoice.orderId} · {new Date(invoice.createdAt).toLocaleDateString("fa-IR")}</p>{role === "admin" && invoice.customerName && <p className="mt-1 text-xs text-gray-400">مشتری: {invoice.customerName}</p>}</div>
      <strong className="text-orange-400">{money(invoice.amount)}</strong>
    </article>)}
  </section>;
}
