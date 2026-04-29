"use client";

import { ToastProvider } from "@/lib/ToastContext";
import { CartProvider } from "@/lib/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export function RootLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <ToastProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </ToastProvider>
    </CartProvider>
  );
}
