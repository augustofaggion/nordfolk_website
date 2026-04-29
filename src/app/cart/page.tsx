"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import CheckoutOverlay from "@/components/CheckoutOverlay";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Calculate total
  const total = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace("€", ""));
    return sum + price * item.quantity;
  }, 0);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-950 to-slate-900">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-light text-amber-50 mb-6">
              Warenkorb
            </h1>
            <p className="text-amber-100/70 font-light text-lg mb-12">
              Ihr Warenkorb ist leer
            </p>
            <Link
              href="/stuehle"
              className="inline-block px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600"
            >
              Zum Einkaufen
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-slate-900">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-light text-amber-50 mb-4">
            Warenkorb
          </h1>
          <p className="text-amber-100/70 font-light text-lg">
            {items.length} {items.length === 1 ? "Artikel" : "Artikel"} in Ihrem
            Warenkorb
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-6 flex gap-6"
              >
                {/* Image */}
                <div className="flex-shrink-0 w-24 h-24">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-sm grayscale opacity-70"
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-light text-amber-50 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-amber-400 text-lg font-light mb-4">
                    {item.price}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-amber-950/50 border border-amber-800/50 rounded-sm p-1">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        className="px-3 py-1 text-amber-50 hover:bg-amber-900/50 transition-colors"
                      >
                        −
                      </button>
                      <span className="px-4 text-amber-50">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="px-3 py-1 text-amber-50 hover:bg-amber-900/50 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="px-4 py-1 text-amber-100 hover:text-amber-50 hover:bg-red-900/30 border border-red-800/30 rounded-sm transition-colors text-sm"
                    >
                      Entfernen
                    </button>
                  </div>
                </div>

                {/* Item Total */}
                <div className="flex-shrink-0 text-right">
                  <p className="text-sm text-amber-100/60 mb-2">Gesamt</p>
                  <p className="text-2xl font-light text-amber-400">
                    €
                    {(
                      parseFloat(item.price.replace("€", "")) * item.quantity
                    ).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-8 h-fit">
            <h2 className="text-xl font-light text-amber-50 mb-6">
              Bestellzusammenfassung
            </h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-amber-800/30">
              <div className="flex justify-between text-sm">
                <span className="text-amber-100/60">Artikel:</span>
                <span className="text-amber-50">{items.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-100/60">Versand:</span>
                <span className="text-amber-50">€0,00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-100/60">Steuern:</span>
                <span className="text-amber-50">—</span>
              </div>
            </div>

            <div className="flex justify-between mb-8">
              <span className="text-lg font-light text-amber-50">Total:</span>
              <span className="text-3xl font-light text-amber-400">
                €{total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="w-full px-6 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:shadow-lg hover:shadow-amber-900/40 mb-4"
            >
              Zur Kasse
            </button>

            <Link
              href="/stuehle"
              className="block text-center px-6 py-3 border border-amber-500/50 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all hover:bg-amber-950/50 hover:border-amber-400"
            >
              Weiter Einkaufen
            </Link>
          </div>
        </div>
      </div>

      {/* Checkout Overlay */}
      <CheckoutOverlay
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        total={total}
      />
    </div>
  );
}
