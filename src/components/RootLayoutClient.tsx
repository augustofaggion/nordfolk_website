"use client";

import { ToastProvider } from "@/lib/ToastContext";
import Navbar from "@/components/Navbar";

export function RootLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <Navbar />
      {children}
    </ToastProvider>
  );
}
