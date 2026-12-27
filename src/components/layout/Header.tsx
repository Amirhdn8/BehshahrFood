"use client";

import { useEffect, useState } from "react";
import { Link, NavLink } from "../../lib/navigation";
import {
  ShoppingCart,
  Menu,
  X,
  ChefHat,
  ShieldCheck,
  Store,
  UserRound,
  ChevronLeft,
  User,
} from "lucide-react";

import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";
import { headerNavigation as navLinks } from "./header/navigation";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { user } = useAuth();
  const { totalQuantity } = useCart();

  const accountHref =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "restaurant"
        ? "/restaurant-panel"
        : user
          ? "/customer-panel"
          : "/login";

  const AccountIcon =
    user?.role === "admin"
      ? ShieldCheck
      : user?.role === "restaurant"
        ? Store
        : UserRound;

  const accountLabel =
    user?.role === "admin"
      ? "پنل مدیریت"
      : user?.role === "restaurant"
        ? "پنل رستوران"
        : user
          ? "پنل مشتری"
          : "ورود و ثبت‌نام مشتری";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-500 ease-in-out ${
        isScrolled
          ? "border-white/[0.12] bg-[#151515]/65 shadow-[0_8px_35px_rgba(0,0,0,0.4)] backdrop-blur-2xl backdrop-saturate-150"
          : "border-white/10 bg-[#101010]/90 shadow-[0_8px_35px_rgba(0,0,0,0.22)] backdrop-blur-xl"
      }`}
    >
      <div
        className={`relative mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          isScrolled ? "h-[68px] sm:h-[74px]" : "h-[76px] sm:h-[84px]"
        }`}
      >
        {/* Brand - Center on mobile and tablet */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 shrink-0 items-center gap-2.5 lg:static lg:z-auto lg:translate-x-0 lg:translate-y-0"
        >
          <div
            className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-[0_5px_25px_rgba(249,115,22,0.22)] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-105 ${
              isScrolled ? "h-10 w-10" : "h-11 w-11 sm:h-12 sm:w-12"
            }`}
          >
            <ChefHat
              size={isScrolled ? 25 : 29}
              strokeWidth={2}
              className="text-[#17100a] transition-all duration-300"
            />

            <span className="absolute -bottom-1 -left-1 h-3 w-3 rounded-full border-2 border-[#101010] bg-white" />
          </div>

          <div>
            <h1
              className={`whitespace-nowrap font-black tracking-tight text-white transition-all duration-300 ${
                isScrolled
                  ? "text-[17px] sm:text-[20px]"
                  : "text-[19px] sm:text-[23px]"
              }`}
            >
              بهشهر <span className="text-orange-500">فود</span>
            </h1>

            <p className="mt-0.5 text-[9px] font-medium tracking-[1.5px] text-gray-500 sm:text-[10px]">
              BEHSHAHR FOOD
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden h-full items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
              className={({ isActive }) =>
                `relative flex h-full items-center px-3 text-[13px] font-bold transition-all duration-300 xl:px-4 xl:text-sm ${
                  isActive
                    ? "text-orange-400"
                    : "text-gray-300 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.title}

                  <span
                    className={`absolute bottom-[14px] left-3 right-3 h-[2px] origin-center rounded-full bg-orange-500 transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 sm:gap-3 lg:flex">
          {/* Cart */}
          <Link
            to="/cart"
            aria-label="سبد خرید"
            className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white transition-all duration-300 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400 sm:h-12 sm:w-12"
          >
            <ShoppingCart
              size={21}
              className="transition-transform duration-300 group-hover:scale-110"
            />

            {totalQuantity > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-[#101010] bg-red-600 px-1 text-[9px] font-black text-white">
                {totalQuantity.toLocaleString("fa-IR")}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link
            to={accountHref}
            aria-label={accountLabel}
            title={accountLabel}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] text-white transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-black sm:h-12 sm:w-12"
          >
            <AccountIcon size={21} strokeWidth={2.2} />
          </Link>
        </div>

        {/* Mobile and Tablet Actions */}
        <div
          dir="rtl"
          className="flex w-full items-center justify-between lg:hidden"
        >
          {/* Right Side: Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white transition-all duration-300 hover:border-orange-500/50 hover:text-orange-400"
          >
            <span className="relative flex h-6 w-6 items-center justify-center">
              <Menu
                size={23}
                className={`absolute transition-all duration-300 ${
                  menuOpen
                    ? "rotate-45 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              />

              <X
                size={23}
                className={`absolute transition-all duration-300 ${
                  menuOpen
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-45 scale-0 opacity-0"
                }`}
              />
            </span>
          </button>

          {/* Left Side: Cart Only - No User Icon */}
          <Link
            to="/cart"
            aria-label="سبد خرید"
            className="group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white transition-all duration-300 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400"
          >
            <ShoppingCart
              size={21}
              className="transition-transform duration-300 group-hover:scale-110"
            />

            {totalQuantity > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-[#101010] bg-red-600 px-1 text-[9px] font-black text-white">
                {totalQuantity.toLocaleString("fa-IR")}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile and Tablet Navigation */}
      {menuOpen && (
        <div className="mobile-menu lg:hidden">
          {/* Backdrop */}
          <div
            className={`fixed inset-0 z-40 bg-black/65 backdrop-blur-[3px] ${
              isScrolled
                ? "top-[68px] sm:top-[74px]"
                : "top-[76px] sm:top-[84px]"
            }`}
            onClick={closeMenu}
          />

          {/* Menu Panel */}
          <div
            id="mobile-navigation"
            className="mobile-menu-panel absolute left-0 right-0 top-full z-50 border-t border-white/10 bg-[#151515] px-5 pb-6 pt-5 shadow-2xl sm:px-8"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-black text-white">منوی بهشهر فود</p>

                <p className="mt-1 text-[11px] text-gray-500">
                  غذای مورد علاقه‌ات رو پیدا کن
                </p>
              </div>

              <span className="rounded-xl bg-orange-500/10 px-3 py-2 text-xs font-bold text-orange-400">
                بهشهر، مازندران
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end={link.href === "/"}
                  onClick={closeMenu}
                  style={{
                    animationDelay: `${index * 65}ms`,
                  }}
                  className={({ isActive }) =>
                    `mobile-menu-item flex items-center justify-between rounded-2xl border px-4 py-3.5 text-sm font-bold transition-all duration-300 ${
                      isActive
                        ? "border-orange-500/30 bg-orange-500/10 text-orange-400"
                        : "border-white/[0.06] bg-white/[0.025] text-gray-300 hover:border-orange-500/30 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.title}

                      <ChevronLeft
                        size={17}
                        className={
                          isActive ? "text-orange-500" : "text-gray-600"
                        }
                      />
                    </>
                  )}
                </NavLink>
              ))}

              {/* Account link inside mobile menu */}
              <Link
                to={accountHref}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-2xl border border-orange-500/20 bg-orange-500/10 px-4 py-3.5 text-sm font-bold text-orange-400 transition-all hover:bg-orange-500/20"
              >
                <span className="flex items-center gap-3">
                  <AccountIcon size={19} />
                  {accountLabel}
                </span>

                <ChevronLeft size={17} />
              </Link>
            </div>

            <div className="mt-5 border-t border-white/[0.07] pt-4 text-center">
              <p className="text-[10px] tracking-widest text-gray-600">
                BEHSHAHR FOOD
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
