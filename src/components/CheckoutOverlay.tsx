"use client";

import { useState } from "react";
import { useToast } from "@/lib/ToastContext";
import { useCart } from "@/lib/CartContext";

interface CheckoutOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
}

interface CheckoutFormData {
  name: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  cardNumber: string;
}

export default function CheckoutOverlay({
  isOpen,
  onClose,
  total,
}: CheckoutOverlayProps) {
  const [formData, setFormData] = useState<CheckoutFormData>({
    name: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
  });
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const { addToast } = useToast();
  const { clearCart } = useCart();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate form
    if (
      !formData.name ||
      !formData.email ||
      !formData.address ||
      !formData.city ||
      !formData.zipCode ||
      !formData.cardNumber
    ) {
      addToast("Bitte füllen Sie alle Felder aus", "error");
      return;
    }

    setLoading(true);

    // Simulate payment processing (90% success rate for demo)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const isSuccess = Math.random() < 0.9;

    if (isSuccess) {
      setPaymentStatus("success");
      addToast("Bestellung erfolgreich abgeschlossen!", "success");
      clearCart();

      // Auto redirect after 3 seconds
      setTimeout(() => {
        onClose();
        setPaymentStatus("idle");
        setFormData({
          name: "",
          email: "",
          address: "",
          city: "",
          zipCode: "",
          cardNumber: "",
        });
      }, 2000);
    } else {
      setPaymentStatus("error");
      addToast("Zahlung fehlgeschlagen. Bitte versuchen Sie erneut.", "error");
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-white rounded-sm shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={loading}
          className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50"
          aria-label="Close"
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
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Success State */}
        {paymentStatus === "success" && (
          <div className="p-12 text-center">
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
              <svg
                className="w-10 h-10 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-light text-gray-900 mb-2">
              Bestellung bestätigt!
            </h2>
            <p className="text-gray-600 mb-4">
              Vielen Dank für Ihren Kauf. Sie erhalten in Kürze eine
              Bestätigungsmail.
            </p>
            <p className="text-2xl font-light text-amber-600">
              €{total.toFixed(2)}
            </p>
          </div>
        )}

        {/* Error State */}
        {paymentStatus === "error" && (
          <div className="p-12">
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full">
              <svg
                className="w-10 h-10 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-light text-gray-900 mb-4">
              Zahlung fehlgeschlagen
            </h2>
            <p className="text-gray-600 mb-6">
              Bitte überprüfen Sie Ihre Kartendaten und versuchen Sie erneut.
            </p>
            <button
              onClick={() => setPaymentStatus("idle")}
              className="px-6 py-2 bg-amber-600 text-white rounded-sm font-light tracking-wider hover:bg-amber-700 transition-colors"
            >
              Erneut versuchen
            </button>
          </div>
        )}

        {/* Form State */}
        {paymentStatus === "idle" && (
          <div className="p-8">
            <h2 className="text-3xl font-light text-gray-900 mb-8">
              Bestellzahlung
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Order Summary */}
              <div className="bg-gray-50 rounded-sm p-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Gesamtbetrag:</span>
                  <span className="text-2xl font-light text-amber-600">
                    €{total.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Dies ist eine Demo-Bestellung. Keine echte Zahlung erfolgt.
                </p>
              </div>

              {/* Customer Information */}
              <div>
                <h3 className="text-lg font-light text-gray-900 mb-4">
                  Persönliche Daten
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Vollständiger Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="col-span-2 px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-500 text-gray-900"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="E-Mail Adresse"
                    value={formData.email}
                    onChange={handleChange}
                    className="col-span-2 px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-500 text-gray-900"
                    required
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Straße und Hausnummer"
                    value={formData.address}
                    onChange={handleChange}
                    className="col-span-2 px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-500 text-gray-900"
                    required
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="Postleitzahl"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className="px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-500 text-gray-900"
                    required
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="Stadt"
                    value={formData.city}
                    onChange={handleChange}
                    className="px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-500 text-gray-900"
                    required
                  />
                </div>
              </div>

              {/* Payment Information */}
              <div>
                <h3 className="text-lg font-light text-gray-900 mb-4">
                  Zahlungsinformation
                </h3>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Kartennummer (z.B. 4532123456789010)"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-500 text-gray-900"
                  required
                />
                <p className="text-xs text-gray-500 mt-2">
                  Dies ist eine Demo. Verwenden Sie beliebige Zahlen.
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-sm font-light tracking-wider uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Wird verarbeitet..."
                  : `€${total.toFixed(2)} Jetzt bezahlen`}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
