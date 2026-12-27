"use client";

import { useEffect, useState } from "react";
import { Link } from "../lib/navigation";
import { ChefHat, ShieldCheck } from "lucide-react";

import LoginForm from "../components/home/LoginForm";
import RegisterForm from "../components/home/RegisterForm";

type Mode = "login" | "register";

function Auth() {
  const [mode, setMode] = useState<Mode>("login");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  const changeMode = (newMode: Mode) => {
    setMode(newMode);
  };

  return (
    <main className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-[#101010] px-3 py-6 text-white sm:px-4 sm:py-14">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-500/[0.08] blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-500/[0.06] blur-[120px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Intro */}
        <div className="hidden lg:block">
          <Link to="/" className="mb-10 inline-flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-black shadow-lg shadow-orange-500/20">
              <ChefHat size={32} />
            </div>

            <div>
              <p className="text-2xl font-black">
                بهشهر <span className="text-orange-500">فود</span>
              </p>

              <p className="mt-1 text-[10px] tracking-[3px] text-gray-500">
                BEHSHAHR FOOD
              </p>
            </div>
          </Link>

          <span className="inline-flex rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm font-bold text-orange-400">
            همراه همیشگی غذای خوب
          </span>

          <h1 className="mt-7 text-4xl font-black leading-[1.8] xl:text-5xl">
            طعم غذای دلخواهت،
            <br />
            <span className="text-orange-500">فقط چند قدم فاصله داره!</span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-9 text-gray-400">
            وارد حساب کاربریت شو یا در چند مرحله ساده عضو بهشهر فود شو و
            رستوران‌های شهر رو راحت‌تر پیدا کن.
          </p>

          <div className="mt-10 flex items-center gap-3 text-sm text-gray-500">
            <ShieldCheck size={20} className="text-orange-400" />
            تجربه‌ای ساده برای سفارش غذای مورد علاقه‌ات
          </div>
        </div>

        {/* Form Card */}
        <div className="mx-auto w-full max-w-[470px]">
          {/* Mobile Header */}
          <div className="mb-5 text-center sm:mb-7 lg:hidden">
            <Link
              to="/"
              className="mb-3 inline-flex items-center gap-2 sm:mb-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-black sm:h-12 sm:w-12 sm:rounded-2xl">
                <ChefHat size={23} className="sm:hidden" />
                <ChefHat size={27} className="hidden sm:block" />
              </div>

              <span className="text-lg font-black sm:text-xl">
                بهشهر <span className="text-orange-500">فود</span>
              </span>
            </Link>

            <h1 className="text-base font-black sm:text-xl">
              به بهشهر فود خوش اومدی!
            </h1>

            <p className="mt-1.5 text-[11px] text-gray-500 sm:mt-2 sm:text-xs">
              برای ادامه وارد حساب شو یا ثبت‌نام کن.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-white/[0.08] bg-[#191919]/95 p-4 shadow-[0_20px_80px_rgba(0,0,0,0.35)] sm:rounded-[2rem] sm:p-8">
            {/* Tabs */}
            <div className="grid grid-cols-2 rounded-xl border border-white/[0.06] bg-[#111111] p-1 sm:rounded-2xl sm:p-1.5">
              <button
                type="button"
                onClick={() => changeMode("login")}
                className={`rounded-lg py-2.5 text-xs font-bold transition-all sm:rounded-xl sm:py-3 sm:text-sm ${
                  mode === "login"
                    ? "bg-orange-500 text-black shadow-lg shadow-orange-500/10"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                ورود
              </button>

              <button
                type="button"
                onClick={() => changeMode("register")}
                className={`rounded-lg py-2.5 text-xs font-bold transition-all sm:rounded-xl sm:py-3 sm:text-sm ${
                  mode === "register"
                    ? "bg-orange-500 text-black shadow-lg shadow-orange-500/10"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                ثبت‌نام
              </button>
            </div>

            {mode === "login" ? (
              <LoginForm onSwitchRegister={() => changeMode("register")} />
            ) : (
              <RegisterForm onSwitchLogin={() => changeMode("login")} />
            )}
          </div>

          <p className="mt-4 text-center text-[9px] tracking-widest text-gray-600 sm:mt-6 sm:text-[10px]">
            BEHSHAHR FOOD · MADE FOR BEHSHAHR
          </p>
        </div>
      </div>
    </main>
  );
}

export default Auth;
