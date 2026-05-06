"use client";

import { useCart } from "@/lib/CartContext";
import { useToast } from "@/lib/ToastContext";
import { useRouter } from "next/navigation";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "OSLO STUHL",
    description:
      "Minimalistisches Design mit ergonomischer Sitzfläche. Gefertigt aus Eiche und Leder.",
    price: "€680",
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=600&fit=crop",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "STOCKHOLM SESSEL",
    description:
      "Skulpturales Design mit hoher Rückenlehne. Handgefertigt aus Nussbaum.",
    price: "€920",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop",
    badge: "Neu",
  },
  {
    id: 3,
    name: "KOPENHAGENER KLASSIK",
    description:
      "Ikonisches Design der 1950er Jahre. Baumwollstoff mit Buchenholzrahmen.",
    price: "€520",
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=600&fit=crop",
  },
];

export default function Products() {
  const router = useRouter();
  const { addItem } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    addToast(`${product.name} zum Warenkorb hinzugefügt`, "success");
  };
  return (
    <section className="w-full py-24 bg-gradient-to-b from-slate-900 via-amber-950 to-amber-950">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="mb-6 inline-block">
            <p className="text-amber-400 text-xs tracking-[0.3em] font-light uppercase">
              Unsere Kollektion
            </p>
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-4 mx-auto"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-amber-50 mb-4">
            Ausgewählte Meisterwerke
          </h2>
          <p className="text-amber-100/70 font-light text-lg max-w-2xl mx-auto">
            Jeder Stuhl ist ein Kunstwerk — handgefertigt mit präzision und
            Liebe zum Detail
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-gradient-to-b from-amber-900/40 to-amber-950/40 backdrop-blur-sm border border-amber-800/30 rounded-sm overflow-hidden transition-all duration-500 hover:border-amber-600/50 hover:shadow-2xl hover:shadow-amber-900/30"
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 right-4 z-20">
                  <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 text-xs font-light tracking-widest uppercase rounded-sm">
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Image Container */}
              <div className="relative h-96 overflow-hidden bg-gradient-to-br from-amber-900 to-slate-900">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Name */}
                <h3 className="text-xl font-light text-amber-50 mb-2 tracking-wider">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-amber-100/60 font-light mb-6 leading-relaxed h-12 overflow-hidden">
                  {product.description}
                </p>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-amber-800/30">
                  <p className="text-2xl font-light text-amber-300">
                    {product.price}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full px-4 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-wider text-sm uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:shadow-lg hover:shadow-amber-900/40"
                  >
                    In den Wagen
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <p className="text-amber-100/60 font-light mb-6">
            Möchten Sie unsere vollständige Kollektion sehen?
          </p>
          <button type="button" onClick={() => router.push("/stuehle")} className="px-10 py-3.5 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:shadow-2xl hover:shadow-amber-900/50">
            Alle Produkte
          </button>
        </div>
      </div>
    </section>
  );
}
