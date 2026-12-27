"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Phone,
  UserRound,
} from "lucide-react";

type RegisterFormProps = {
  onSwitchLogin: () => void;
};

function RegisterForm({ onSwitchLogin }: RegisterFormProps) {
  const [step, setStep] = useState(1);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [registerError, setRegisterError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const phoneIsValid = /^09\d{9}$/.test(phone.trim());

  const inputClass =
    "w-full rounded-xl sm:rounded-2xl border border-white/10 bg-[#111111] py-3 sm:py-4 pl-4 pr-11 sm:pr-12 text-xs sm:text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/10";

  const passwordInputClass = `${inputClass} !pl-12 sm:!pl-14 text-left`;

  const iconClass =
    "pointer-events-none absolute right-3.5 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500";

  const eyeButtonClass =
    "absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-orange-400";

  const handleNext = () => {
    setRegisterError("");

    if (step === 1) {
      if (fullName.trim().length < 3) {
        setRegisterError("لطفاً نام و نام خانوادگی خودت رو وارد کن.");
        return;
      }

      setStep(2);
      return;
    }

    if (step === 2) {
      if (!phoneIsValid) {
        setRegisterError("شماره موبایل باید با ۰۹ شروع بشه و ۱۱ رقم باشه.");
        return;
      }

      setStep(3);
      return;
    }

    if (step === 3) {
      if (password.length < 8) {
        setRegisterError("رمز عبور باید حداقل ۸ کاراکتر داشته باشه.");
        return;
      }

      if (password !== confirmPassword) {
        setRegisterError("رمز عبور و تکرار اون با هم مطابقت ندارن.");
        return;
      }

      setSuccessMessage(
        "اطلاعات ثبت‌نامت تکمیل شد. برای فعال شدن حساب، اتصال به سرور لازمه.",
      );
    }
  };

  const handlePrevious = () => {
    setRegisterError("");
    setStep((current) => current - 1);
  };

  return (
    <div className="mt-6 sm:mt-8">
      <div>
        <h2 className="text-xl font-black sm:text-2xl">ساخت حساب کاربری</h2>

        <p className="mt-1.5 text-xs leading-6 text-gray-500 sm:mt-2 sm:text-sm sm:leading-7">
          فقط چند قدم تا عضویت در بهشهر فود فاصله داری.
        </p>
      </div>

      {/* Progress */}
      <div className="mt-5 sm:mt-7">
        <div className="mb-2.5 flex items-center justify-between sm:mb-3">
          <span className="text-[11px] font-bold text-gray-400 sm:text-xs">
            مرحله {step} از ۳
          </span>

          <span className="text-[11px] font-bold text-orange-400 sm:text-xs">
            {Math.round((step / 3) * 100)}٪
          </span>
        </div>

        <div className="flex gap-1.5 sm:gap-2" dir="ltr">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className={`h-1 sm:h-1.5 flex-1 rounded-full transition-all duration-300 ${
                step >= item ? "bg-orange-500" : "bg-white/10"
              }`}
            />
          ))}
        </div>

        <div className="mt-3 flex justify-between text-[9px] font-medium sm:mt-4 sm:text-[10px]">
          <span className={step >= 1 ? "text-orange-400" : "text-gray-600"}>
            اطلاعات شخصی
          </span>

          <span className={step >= 2 ? "text-orange-400" : "text-gray-600"}>
            شماره موبایل
          </span>

          <span className={step >= 3 ? "text-orange-400" : "text-gray-600"}>
            رمز عبور
          </span>
        </div>
      </div>

      {successMessage ? (
        <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/[0.07] p-4 text-center sm:mt-8 sm:rounded-2xl sm:p-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-400 sm:h-16 sm:w-16 sm:rounded-2xl">
            <CheckCircle2 size={28} className="sm:hidden" />
            <CheckCircle2 size={34} className="hidden sm:block" />
          </div>

          <h3 className="mt-4 text-base font-black text-white sm:mt-5 sm:text-lg">
            اطلاعاتت تکمیل شد!
          </h3>

          <p className="mt-2 text-xs leading-7 text-gray-400 sm:mt-3 sm:text-sm sm:leading-8">
            {successMessage}
          </p>

          <button
            type="button"
            onClick={onSwitchLogin}
            className="mt-5 w-full rounded-xl bg-orange-500 py-3.5 text-xs font-black text-black transition hover:bg-orange-400 sm:mt-6 sm:rounded-2xl sm:py-4 sm:text-sm"
          >
            بازگشت به صفحه ورود
          </button>
        </div>
      ) : (
        <div className="mt-5 sm:mt-7">
          {step === 1 && (
            <div>
              <label className="mb-2 block text-[11px] font-bold text-gray-300 sm:text-xs">
                نام و نام خانوادگی
              </label>

              <div className="relative">
                <UserRound size={18} className={iconClass} />

                <input
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="مثلاً علی محمدی"
                  className={inputClass}
                />
              </div>

              <p className="mt-2 text-[10px] leading-6 text-gray-600 sm:mt-3 sm:text-xs">
                اسمت رو وارد کن تا بتونیم بهتر بهت خوش‌آمد بگیم.
              </p>
            </div>
          )}

          {step === 2 && (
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

              <p className="mt-2 text-[10px] leading-6 text-gray-600 sm:mt-3 sm:text-xs">
                شماره موبایلت برای ورود به حساب کاربری استفاده می‌شه.
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 sm:space-y-5">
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
                    placeholder="حداقل ۸ کاراکتر"
                    className={passwordInputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label="نمایش یا مخفی کردن رمز"
                    className={eyeButtonClass}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-bold text-gray-300 sm:text-xs">
                  تکرار رمز عبور
                </label>

                <div className="relative">
                  <LockKeyhole size={18} className={iconClass} />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    dir="ltr"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="رمز عبورت رو دوباره وارد کن"
                    className={passwordInputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                    aria-label="نمایش یا مخفی کردن تکرار رمز"
                    className={eyeButtonClass}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {registerError && (
            <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2.5 text-[11px] leading-6 text-red-400 sm:mt-5 sm:px-4 sm:py-3 sm:text-xs">
              {registerError}
            </p>
          )}

          <div className="mt-5 flex gap-2.5 sm:mt-7 sm:gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={handlePrevious}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] py-3.5 text-xs font-bold text-white transition hover:border-orange-500/40 sm:gap-2 sm:rounded-2xl sm:py-4 sm:text-sm"
              >
                <ArrowRight size={16} />
                مرحله قبل
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="flex flex-[1.5] items-center justify-center gap-2 rounded-xl bg-orange-500 py-3.5 text-xs font-black text-black transition hover:bg-orange-400 sm:rounded-2xl sm:py-4 sm:text-sm"
            >
              {step === 3 ? "تکمیل ثبت‌نام" : "مرحله بعد"}
              {step !== 3 && <ArrowLeft size={17} />}
            </button>
          </div>
        </div>
      )}

      {!successMessage && (
        <p className="mt-5 text-center text-[11px] text-gray-500 sm:mt-7 sm:text-xs">
          قبلاً حساب ساختی؟{" "}
          <button
            type="button"
            onClick={onSwitchLogin}
            className="font-bold text-orange-400 hover:text-orange-300"
          >
            وارد شو
          </button>
        </p>
      )}
    </div>
  );
}

export default RegisterForm;
