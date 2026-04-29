"use client";

import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import { useToast } from "@/lib/ToastContext";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
}

export const products: Product[] = [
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
  {
    id: 4,
    name: "MALMÖ LOUNGE",
    description:
      "Komfortabler Sessel mit breiter Sitzfläche. Bezug: Naturleinen, Gestell: Buche.",
    price: "€750",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop",
  },
  {
    id: 5,
    name: "BERGEN ESSTISCH STUHL",
    description:
      "Klassischer Esszimmerstuhl mit gepolstertem Sitz. Buchenholz, zeitloses Design.",
    price: "€450",
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=600&fit=crop",
  },
  {
    id: 6,
    name: "TRONDHEIM CHEFSESSEL",
    description:
      "Premium Bürostuhl mit Armlehnen. Ergonomisch, Drehfunktion, Höhenverstellung.",
    price: "€1200",
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=600&fit=crop",
  },
];

export default function StuhlePage() {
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
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-slate-900">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-24">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="mb-6 inline-block">
            <p className="text-amber-400 text-xs tracking-[0.3em] font-light uppercase">
              Vollständige Kollektion
            </p>
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-4 mx-auto"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-amber-50 mb-4">
            Skandinavische Stühle
          </h1>
          <p className="text-amber-100/70 font-light text-lg max-w-2xl mx-auto">
            Handgefertigte nordische Stühle von zeitlosem Design. Jedes Stück
            wird mit Präzision und Liebe zum Detail gefertigt.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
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
              <div className="relative h-80 overflow-hidden bg-gradient-to-br from-amber-900 to-slate-900">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Name */}
                <h3 className="text-lg font-light text-amber-50 mb-2 tracking-wider">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-amber-100/60 font-light mb-6 leading-relaxed line-clamp-2">
                  {product.description}
                </p>

                {/* Footer with Price and Button */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xl font-light text-amber-400">
                    {product.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="px-6 py-2 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-xs uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:shadow-lg hover:shadow-amber-900/40"
                  >
                    In Warenkorb
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-block px-8 py-3 border border-amber-500/50 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all hover:bg-amber-950/50 hover:border-amber-400"
          >
            Zurück zur Startseite
          </Link>
        </div>
      </div>
    </div>
  );
}
