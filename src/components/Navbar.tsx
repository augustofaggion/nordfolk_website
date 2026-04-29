"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { items } = useCart();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { label: "Startseite", href: "/" },
    { label: "Stühle", href: "/stuehle" },
    { label: "Über Uns", href: "/about-us" },
    { label: "Kontakt", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-b from-amber-950/98 to-amber-950/95 backdrop-blur-md shadow-2xl border-b border-amber-900/30">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="/"
              className="text-2xl md:text-3xl font-light text-amber-50 tracking-[0.3em] transition-all duration-300 hover:text-amber-100"
            >
              NORDFOLK
            </a>
            <div className="h-0.5 w-12 bg-gradient-to-r from-amber-600 to-amber-700 mt-1"></div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-light text-amber-100 hover:text-white transition-all duration-300 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Shop Now Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            <Link
              href="/cart"
              className="relative inline-flex items-center justify-center w-10 h-10 text-amber-100 hover:text-white transition-colors"
              aria-label="Warenkorb"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 bg-amber-600 text-white text-xs font-light rounded-full">
                  {items.length}
                </span>
              )}
            </Link>

            <Link
              href="/stuehle"
              className="hidden md:block px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-wider text-sm transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:shadow-lg hover:shadow-amber-900/50"
            >
              JETZT KAUFEN
            </Link>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-sm text-amber-100 hover:text-white hover:bg-amber-900/50 transition-all duration-300"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className={`block h-6 w-6 transition-transform duration-300 ${isOpen ? "scale-110" : ""}`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d={
                      isOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-100" : "max-h-0"
        }`}
      >
        <div className="px-4 py-6 space-y-4 bg-gradient-to-b from-amber-950/90 to-amber-950/80 border-t border-amber-900/30">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block px-4 py-3 text-amber-100 hover:text-white text-sm font-light transition-all duration-200 border-l-2 border-amber-800 hover:border-amber-500 hover:pl-6"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button className="w-full mt-4 px-4 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-sm transition-all duration-300 hover:from-amber-500 hover:to-amber-600">
            JETZT KAUFEN
          </button>
        </div>
      </div>
    </nav>
  );
}
