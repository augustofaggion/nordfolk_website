"use client";

import { useState } from "react";
import { useToast } from "@/lib/ToastContext";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const [email, setEmail] = useState("");
  const { addToast } = useToast();

  const handleSubscribe = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email) {
      addToast("Bitte geben Sie Ihre E-Mail-Adresse ein", "error");
      return;
    }

    addToast("Vielen Dank für Ihr Abonnement!", "success");
    setEmail("");
  };

  return (
    <footer className="w-full bg-gradient-to-t from-amber-950 via-slate-900 to-amber-950/80 border-t border-amber-900/30 mt-auto">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 pb-16 border-b border-amber-800/30">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-light text-amber-50 tracking-[0.2em] mb-6">
              NORDFOLK
            </h3>
            <p className="text-amber-100/60 font-light text-sm leading-relaxed mb-4">
              Skandinavische Stühle mit zeitlosem Design und handwerklicher
              Perfektion.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-amber-900/50 hover:bg-amber-800 transition-colors flex items-center justify-center"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5 text-amber-50"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333H16V2.169c-.585-.089-1.308-.169-2.227-.169-2.995 0-5.773 1.869-5.773 5.653v1.647z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-amber-900/50 hover:bg-amber-800 transition-colors flex items-center justify-center"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5 text-amber-50"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-amber-900/50 hover:bg-amber-800 transition-colors flex items-center justify-center"
                aria-label="Twitter"
              >
                <svg
                  className="w-5 h-5 text-amber-50"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Kollektion */}
          <div>
            <h4 className="text-sm font-light text-amber-100 uppercase tracking-widest mb-6">
              Kollektion
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/#products"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Alle Stühle
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Bestseller
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Neue Kollektion
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-sm font-light text-amber-100 uppercase tracking-widest mb-6">
              Information
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/contact"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Über Uns
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Versand & Rückgabe
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-light text-amber-100 uppercase tracking-widest mb-6">
              Rechtliches
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  AGB
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-amber-100/60 hover:text-amber-50 font-light text-sm transition-colors"
                >
                  Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-8 mb-16">
          <div className="bg-amber-900/20 border border-amber-800/30 rounded-sm p-6 md:p-8">
            <h3 className="text-xl font-light text-amber-50 mb-4">
              Newsletter
            </h3>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col md:flex-row gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ihre E-Mail"
                className="flex-1 px-4 py-3 bg-amber-950/50 border border-amber-800/50 rounded-sm text-amber-50 font-light focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-colors"
              >
                Abonieren
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-amber-800/30">
          <p className="text-amber-100/50 font-light text-xs mb-4 md:mb-0">
            © {currentYear} NORDFOLK. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <span className="text-amber-100/50 font-light text-xs">
              Zahlungsarten:
            </span>
            <div className="flex gap-3">
              <span className="w-8 h-5 bg-amber-900/50 rounded flex items-center justify-center text-xs text-amber-100/60 font-light">
                VISA
              </span>
              <span className="w-8 h-5 bg-amber-900/50 rounded flex items-center justify-center text-xs text-amber-100/60 font-light">
                MC
              </span>
              <span className="w-8 h-5 bg-amber-900/50 rounded flex items-center justify-center text-xs text-amber-100/60 font-light">
                PP
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
