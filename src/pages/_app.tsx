import type { AppProps } from "next/app";
import type { ReactNode } from "react";

import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { FavoritesProvider } from "@/contexts/FavoritesContext";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <CartProvider>
          <Component {...pageProps} />
        </CartProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}
