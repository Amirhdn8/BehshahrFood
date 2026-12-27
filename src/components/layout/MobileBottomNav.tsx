"use client";

import { NavLink } from "../../lib/navigation";
import { House, Heart, ClipboardList, UserRound, ShieldCheck, Store } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

function MobileBottomNav() {
  const { user, loading } = useAuth();
  const accountHref = user?.role === "admin" ? "/admin" : user?.role === "restaurant" ? "/restaurant-panel" : user ? "/customer-panel" : "/login";
  const ordersHref = user?.role === "admin" ? "/admin" : user?.role === "restaurant" ? "/restaurant-panel" : "/my-orders";
  const AccountIcon = user?.role === "admin" ? ShieldCheck : user?.role === "restaurant" ? Store : UserRound;
  const accountTitle = user?.role === "admin" ? "مدیریت" : user?.role === "restaurant" ? "پنل رستوران" : user ? "پنل مشتری" : "حساب کاربری";
  const navItems = [
    { title: "خانه", href: "/", icon: House, end: true },
    { title: "علاقه‌مندی‌ها", href: "/favorites", icon: Heart },
    { title: user?.role === "customer" ? "سفارش‌های من" : "سفارش‌ها", href: ordersHref, icon: ClipboardList },
    { title: loading ? "حساب کاربری" : accountTitle, href: accountHref, icon: AccountIcon },
  ];

  return (
    <nav aria-label="ناوبری موبایل" className="mobile-bottom-nav fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#292929]/95 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.25)] lg:hidden">
      <div className="mx-auto grid h-[72px] max-w-[600px] grid-cols-4 items-center px-2 sm:h-[78px] sm:px-6">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <NavLink key={`${item.href}-${index}`} to={item.href} end={item.end}
              className={({ isActive }) => `mobile-nav-item ${isActive ? "active" : ""} relative flex h-full flex-col items-center justify-center gap-1 transition-all duration-300 ${isActive ? "text-orange-400" : "text-gray-300 hover:text-white"}`}>
              {({ isActive }) => <>
                <Icon size={22} strokeWidth={isActive ? 2.4 : 1.8} className="mobile-nav-icon" />
                <span className={`whitespace-nowrap text-[10px] font-medium transition-all duration-300 sm:text-xs ${isActive ? "font-bold" : ""}`}>{item.title}</span>
                {isActive && <span className="mobile-nav-indicator absolute bottom-1 h-[3px] w-5 rounded-full bg-orange-500" />}
              </>}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileBottomNav;
