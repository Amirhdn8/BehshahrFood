import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/index.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/vazirmatn/900.css";
import { FavoritesProvider } from "@/contexts/FavoritesContext";
import MainLayout from "@/components/layout/MainLayout";

export const metadata: Metadata = {
  title: "بهشهر فود | سفارش آنلاین غذا",
  description: "منوی رستوران‌ها و سفارش آنلاین غذا در بهشهر",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="fa" dir="rtl"><body><FavoritesProvider><MainLayout>{children}</MainLayout></FavoritesProvider></body></html>;
}
