"use client";

import { useEffect } from "react";
import { Link } from "../lib/navigation";
import {
  Clock3,
  Utensils,
  Store,
  Headset,
  Tags,
  ClipboardList,
  MapPin,
  Phone,
  ArrowLeft,
  Heart,
  Target,
  Users,
  CheckCircle2,
  ChefHat,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: Utensils,
    title: "تنوع رستوران‌ها",
    description:
      "رستوران‌های مختلف بهشهر رو یک‌جا ببین و غذای دلخواهت رو انتخاب کن.",
  },
  {
    icon: Zap,
    title: "سفارش آسان و سریع",
    description:
      "بدون دردسر و اتلاف وقت، غذای مورد علاقه‌ات رو آنلاین سفارش بده.",
  },
  {
    icon: Headset,
    title: "پشتیبانی مشتریان",
    description: "در مسیر سفارش، برای پاسخ‌گویی و راهنمایی کنارت هستیم.",
  },
  {
    icon: ClipboardList,
    title: "مشاهده منو و قیمت‌ها",
    description: "قبل از سفارش، غذاها و قیمت‌های رستوران‌ها رو بررسی کن.",
  },
  {
    icon: Tags,
    title: "تخفیف و پیشنهادهای ویژه",
    description: "از پیشنهادها و تخفیف‌های جذاب رستوران‌ها باخبر شو.",
  },
  {
    icon: CheckCircle2,
    title: "پیگیری سفارش",
    description: "از وضعیت سفارش خودت در مسیر آماده‌سازی و تحویل باخبر شو.",
  },
];

const values = [
  {
    icon: Clock3,
    title: "صرفه‌جویی در زمان",
    description: "سفارش غذا بدون تماس‌های مکرر و معطلی.",
  },
  {
    icon: Heart,
    title: "تجربه بهتر",
    description: "انتخاب راحت‌تر و تجربه‌ای لذت‌بخش‌تر از سفارش غذا.",
  },
  {
    icon: Store,
    title: "حمایت از رستوران‌های شهر",
    description: "کمک به دیده‌شدن و رشد کسب‌وکارهای محلی بهشهر.",
  },
];

function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#101010] pb-16 text-white">
      {/* Hero */}
      <section className="relative px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.16),transparent_50%)]" />
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-orange-500/[0.07] blur-[100px]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl border border-orange-500/20 bg-orange-500/10 text-orange-400 shadow-[0_0_45px_rgba(249,115,22,0.12)]">
              <ChefHat size={34} />
            </div>

            <span className="mb-5 inline-flex rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-bold text-orange-400 sm:text-sm">
              درباره بهشهر فود
            </span>

            <h1 className="text-3xl font-black leading-[1.7] text-white sm:text-5xl sm:leading-[1.6] lg:text-6xl">
              غذای دلخواهت،
              <span className="text-orange-500"> راحت‌تر از همیشه!</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base sm:leading-9">
              بهشهر فود یک پلتفرم سفارش آنلاین غذا در شهر بهشهره؛ اومدیم تا
              انتخاب غذا و سفارش از رستوران‌های شهر رو ساده‌تر، سریع‌تر و
              لذت‌بخش‌تر کنیم.
            </p>

            <p className="mt-7 text-lg font-black text-orange-400 sm:text-xl">
              کمتر منتظر بمون، راحت‌تر غذاتو سفارش بده!
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/restaurants"
                className="inline-flex items-center gap-2 rounded-2xl bg-orange-500 px-6 py-3.5 text-sm font-black text-black transition-all duration-300 hover:bg-orange-400 hover:shadow-[0_8px_30px_rgba(249,115,22,0.2)]"
              >
                دیدن رستوران‌ها
                <ArrowLeft size={18} />
              </Link>

              <a
                href="#our-story"
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-orange-500/40 hover:bg-white/[0.07]"
              >
                بیشتر با ما آشنا شو
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="our-story" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-orange-500/[0.07] blur-2xl" />

            <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-[#24201d] via-[#191919] to-[#111111] p-7 sm:min-h-[360px] sm:p-10">
              <div className="absolute -bottom-16 -left-10 h-64 w-64 rounded-full border-[35px] border-orange-500/[0.06]" />

              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500 text-black">
                <Heart size={32} />
              </div>

              <div className="relative">
                <p className="mb-3 text-sm font-bold text-orange-400">
                  BEHSHAHR FOOD
                </p>
                <h3 className="text-2xl font-black leading-[1.8] sm:text-3xl">
                  برای راحتی مردم شهر،
                  <br />
                  برای رشد رستوران‌های شهر.
                </h3>
                <p className="mt-4 text-sm text-gray-500">
                  همراه مردم و کسب‌وکارهای محلی بهشهر
                </p>
              </div>
            </div>
          </div>

          <div>
            <span className="text-sm font-bold text-orange-400">داستان ما</span>

            <h2 className="mt-3 text-2xl font-black leading-relaxed sm:text-3xl">
              بهشهر فود از کجا شروع شد؟
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-9 text-gray-400 sm:text-base">
              <p>
                ایده بهشهر فود از یک نیاز ساده شکل گرفت؛ اینکه مردم شهر بتونن
                راحت‌تر غذای مورد علاقه‌شون رو پیدا کنن و بدون دردسر از
                رستوران‌های بهشهر سفارش بدن.
              </p>

              <p>
                از طرف دیگه، می‌خواستیم رستوران‌های شهر هم فرصت بهتری برای معرفی
                منو، نمایش غذاها و دریافت سفارش‌های آنلاین داشته باشن.
              </p>

              <p>
                به همین دلیل، بهشهر فود رو با هدف بهتر کردن تجربه سفارش آنلاین
                غذا و نزدیک‌تر کردن مشتریان به رستوران‌های شهر راه‌اندازی کردیم.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-orange-500/15 bg-gradient-to-l from-orange-500/[0.10] via-[#1b1917] to-[#171717] p-7 sm:p-10 lg:p-14">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
              <Target size={29} />
            </div>

            <h2 className="mt-5 text-2xl font-black sm:text-3xl">
              هدف ما چیه؟
            </h2>

            <p className="mt-5 text-sm leading-9 text-gray-300 sm:text-base sm:leading-10">
              هدف ما اینه که سفارش غذا در بهشهر به تجربه‌ای راحت‌تر و سریع‌تر
              تبدیل بشه؛ جایی که مشتری بتونه رستوران‌ها و منوها رو مقایسه کنه،
              غذای دلخواهش رو انتخاب کنه و به‌سادگی سفارش خودش رو ثبت و پیگیری
              کنه.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-sm font-bold text-orange-400">
              چرا بهشهر فود؟
            </span>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              یک راه ساده برای سفارش غذای مورد علاقه‌ات
            </h2>

            <p className="mt-4 text-sm leading-8 text-gray-500">
              امکاناتی که کمک می‌کنن انتخاب و سفارش غذات راحت‌تر باشه.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-white/[0.07] bg-[#171717] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:bg-[#1c1b19]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-black">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-base font-black text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-8 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 text-center">
            <span className="text-sm font-bold text-orange-400">
              چیزی که بهش اهمیت می‌دیم
            </span>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              همراه مردم و رستوران‌های بهشهر
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/[0.07] bg-[#151515] p-6 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-5 font-black text-white">{item.title}</h3>

                  <p className="mt-3 text-sm leading-8 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local Team */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/[0.07] bg-[#171717] p-7 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-4 flex items-center gap-2 text-orange-400">
                <MapPin size={19} />
                <span className="text-sm font-bold">از بهشهر، برای بهشهر</span>
              </div>

              <h2 className="text-2xl font-black leading-relaxed sm:text-3xl">
                یک تجربه بهتر برای شهر خودمون
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-9 text-gray-400">
                بهشهر فود یک مجموعه محلیه که با شناخت نیازهای مردم و رستوران‌های
                شهر، تلاش می‌کنه سفارش آنلاین غذا رو در بهشهر ساده‌تر و
                کاربردی‌تر کنه.
              </p>
            </div>

            <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-orange-500/10 text-orange-400 sm:h-28 sm:w-28">
              <Users size={48} strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-[#24201d] to-[#151515] p-7 sm:p-10 lg:p-14">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange-500/[0.08] blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-black">
              <Headset size={29} />
            </div>

            <h2 className="mt-5 text-2xl font-black sm:text-3xl">
              با ما در ارتباط باش!
            </h2>

            <p className="mt-4 text-sm leading-8 text-gray-400">
              سؤال، پیشنهاد یا انتقادی داری؟ خوشحال می‌شیم صدات رو بشنویم. برای
              ارتباط با تیم بهشهر فود می‌تونی از راه‌های زیر استفاده کنی.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="tel:09338346383"
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-orange-500 px-6 py-4 text-sm font-black text-black transition-all hover:bg-orange-400"
              >
                <Phone size={19} />
                ۰۹۳۳۸۳۴۶۳۸۳
              </a>

              <a
                href="https://www.instagram.com/BehshahrFood/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-6 py-4 text-sm font-bold text-white transition-all hover:border-orange-500/40 hover:bg-orange-500/10"
              >
                <span className="text-lg font-black">@</span>
                BehshahrFood
              </a>
            </div>

            <p className="mt-8 text-xs font-bold tracking-widest text-gray-600">
              BEHSHAHR FOOD · MADE FOR BEHSHAHR
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
