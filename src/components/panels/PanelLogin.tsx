"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ChefHat, Eye, EyeOff, KeyRound, Mail } from "lucide-react";
import { notifyAuthChanged } from "../../contexts/AuthContext";

export default function PanelLogin() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "ورود انجام نشد.");
      notifyAuthChanged();
      router.push(result.user.role === "admin" ? "/admin" : result.user.role === "restaurant" ? "/restaurant-panel" : "/customer-panel");
      router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "خطای ورود"); }
    finally { setLoading(false); }
  }

  return <main className="flex min-h-[75vh] items-center justify-center bg-[#111] px-4 py-12 text-white"><section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#1a1a1a] p-6 shadow-2xl sm:p-8"><div className="mb-7 text-center"><div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-orange-500 text-black"><ChefHat size={28}/></div><h1 className="text-2xl font-black">ورود به بهشهر فود</h1><p className="mt-2 text-sm text-gray-500">ورود به حساب مشتری، رستوران یا مدیریت</p></div>
    <div className="mb-5 grid grid-cols-2 rounded-xl bg-[#111] p-1 text-sm"><button type="button" onClick={() => setMode("login")} className={`rounded-lg py-2 ${mode === "login" ? "bg-orange-500 font-bold text-black" : "text-gray-400"}`}>ورود</button><button type="button" onClick={() => setMode("register")} className={`rounded-lg py-2 ${mode === "register" ? "bg-orange-500 font-bold text-black" : "text-gray-400"}`}>ثبت‌نام مشتری</button></div>
    <form onSubmit={submit} className="space-y-4">{mode === "register" && <label className="block text-sm text-gray-300">نام و نام خانوادگی<input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#111] px-3 py-3 outline-none focus:border-orange-500/60"/></label>}<label className="block text-sm text-gray-300">ایمیل<div className="mt-2 flex items-center gap-2 rounded-xl border border-white/10 bg-[#111] px-3"><Mail size={17} className="text-orange-400"/><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-transparent py-3 outline-none" autoComplete="username"/></div></label>
    <label className="block text-sm text-gray-300">رمز عبور<div className="mt-2 flex items-center gap-2 rounded-xl border border-white/10 bg-[#111] px-3"><KeyRound size={17} className="text-orange-400"/><input required type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-transparent py-3 outline-none" autoComplete="current-password"/><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="نمایش رمز عبور" className="text-gray-500">{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>
    {error && <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
    <button disabled={loading} className="w-full rounded-xl bg-orange-500 py-3 font-black text-black disabled:opacity-50">{loading ? "لطفاً صبر کنید…" : mode === "login" ? "ورود به حساب" : "ثبت‌نام مشتری"}</button></form>
    {mode === "register" && <p className="mt-4 text-center text-xs text-gray-500">ثبت‌نام عمومی فقط برای مشتریان فعال است. ایجاد حساب رستوران فقط از پنل مدیریت کل انجام می‌شود.</p>}
  </section></main>;
}
