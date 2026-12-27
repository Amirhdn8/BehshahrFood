"use client";
import type { ReactNode } from "react";
import Header from "./Header";
import MobileBottomNav from "./MobileBottomNav";
import { CartProvider } from "../../contexts/CartContext";
import { AuthProvider } from "../../contexts/AuthContext";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
    <CartProvider>
      <div dir="rtl" className="min-h-screen bg-[#111111] pb-[60px] text-white lg:pb-0">
        <Header />
        <main>{children}</main>
        <MobileBottomNav />
      </div>
    </CartProvider>
    </AuthProvider>
  );
}
