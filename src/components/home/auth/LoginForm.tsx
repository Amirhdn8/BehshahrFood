"use client";

import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Phone } from "lucide-react";

type LoginFormProps = {
  onSwitchRegister: () => void;
};

function LoginForm({ onSwitchRegister }: LoginFormProps) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  const phoneIsValid = /^09\d{9}$/.test(phone.trim());

  const handleLogin = () => {
    setLoginError("");

    if (!phoneIsValid) {
      setLoginError("لطفاً شماره موبایل معتبر وارد کن.");
      return;
    }

    if (!password) {
      setLoginError("لطفاً رمز عبورت رو وارد کن.");
      return;
    }

    setLoginError(
      "ورود واقعی بعد از اتصال به سیستم حساب‌های کاربری فعال می‌شه.",
    );
  };

  const inputClass =
    "w-full rounded-xl sm:rounded-2xl border border-white/10 bg-[#111111] py-3 sm:py-4 pl-4 pr-11 sm:pr-12 text-xs sm:text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/10";

  const passwordInputClass = `${inputClass} !pl-12 sm:!pl-14 text-left`;

  const iconClass =
    "pointer-events-none absolute right-3.5 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500";

  const eyeButtonClass =
    "absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-orange-400";

  return (
    <div className="mt-6 sm:mt-8">
      <div>
        <h2 className="text-xl font-black sm:text-2xl">ورود به حساب</h2>

        <p className="mt-1.5 text-xs leading-6 text-gray-500 sm:mt-2 sm:text-sm sm:leading-7">
          شماره موبایل و رمز عبورت رو وارد کن.
        </p>
      </div>

      <div className="mt-5 space-y-4 sm:mt-7 sm:space-y-5">
        <div>
          <label className="mb-2 block text-[11px] font-bold text-gray-300 sm:text-xs">
            شماره موبایل
          </label>

          <div className="relative">
            <Phone size={18} className={iconClass} />

            <input
              type="tel"
              inputMode="numeric"
              dir="ltr"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="09123456789"
              className={`${inputClass} text-left`}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[11px] font-bold text-gray-300 sm:text-xs">
            رمز عبور
          </label>

          <div className="relative">
            <LockKeyhole size={18} className={iconClass} />

            <input
              type={showPassword ? "text" : "password"}
              dir="ltr"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="رمز عبور خودت رو وارد کن"
              className={passwordInputClass}
            />

            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "مخفی کردن رمز" : "نمایش رمز"}
              className={eyeButtonClass}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {loginError && (
          <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2.5 text-[11px] leading-6 text-red-400 sm:px-4 sm:py-3 sm:text-xs">
            {loginError}
          </p>
        )}

        <button
          type="button"
          onClick={handleLogin}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3.5 text-xs font-black text-black transition hover:bg-orange-400 hover:shadow-[0_8px_30px_rgba(249,115,22,0.15)] sm:rounded-2xl sm:py-4 sm:text-sm"
        >
          ورود به حساب
          <ArrowLeft size={17} />
        </button>

        <p className="text-center text-[11px] text-gray-500 sm:text-xs">
          هنوز عضو بهشهر فود نشدی؟{" "}
          <button
            type="button"
            onClick={onSwitchRegister}
            className="font-bold text-orange-400 hover:text-orange-300"
          >
            ثبت‌نام کن
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;
