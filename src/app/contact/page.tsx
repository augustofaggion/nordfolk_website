"use client";

import { useState } from "react";
import Link from "next/link";
import { useToast } from "@/lib/ToastContext";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      addToast("Bitte füllen Sie alle Felder aus", "error");
      return;
    }

    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setLoading(false);
    addToast(
      "E-Mail erfolgreich versendet! Wir melden uns bald bei Ihnen.",
      "success",
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-slate-900">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-6 inline-block">
            <p className="text-amber-400 text-xs tracking-[0.3em] font-light uppercase">
              Kontaktieren Sie uns
            </p>
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-4 mx-auto"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-amber-50 mb-4">
            Wir sind für Sie da
          </h1>
          <p className="text-amber-100/70 font-light text-lg max-w-2xl mx-auto">
            Haben Sie Fragen zu unseren Produkten? Wir freuen uns, von Ihnen zu
            hören.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Contact Form */}
          <div>
            <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm text-amber-100/70 mb-3 uppercase tracking-wider font-light">
                    Ihr Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-amber-950/50 border border-amber-800/50 rounded-sm text-amber-50 font-light focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="Max Mustermann"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm text-amber-100/70 mb-3 uppercase tracking-wider font-light">
                    E-Mail Adresse
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-amber-950/50 border border-amber-800/50 rounded-sm text-amber-50 font-light focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="max@beispiel.de"
                    required
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm text-amber-100/70 mb-3 uppercase tracking-wider font-light">
                    Betreff
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-amber-950/50 border border-amber-800/50 rounded-sm text-amber-50 font-light focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="Wie können wir helfen?"
                    required
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm text-amber-100/70 mb-3 uppercase tracking-wider font-light">
                    Nachricht
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 bg-amber-950/50 border border-amber-800/50 rounded-sm text-amber-50 font-light focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    placeholder="Schreiben Sie Ihre Nachricht hier..."
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-amber-900/40"
                >
                  {loading ? "Wird versendet..." : "Nachricht Senden"}
                </button>

                <p className="text-xs text-amber-100/50 font-light text-center">
                  Dies ist eine Demo-Website. E-Mails werden nicht wirklich
                  versendet.
                </p>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Phone */}
              <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-amber-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-amber-100/60 uppercase tracking-wider font-light mb-1">
                      Telefon
                    </p>
                    <p className="text-sm text-amber-50 font-light">
                      +49 (0) 123 456789
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-amber-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-amber-100/60 uppercase tracking-wider font-light mb-1">
                      E-Mail
                    </p>
                    <p className="text-sm text-amber-50 font-light">
                      info@nordfolk.de
                    </p>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-amber-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-amber-100/60 uppercase tracking-wider font-light mb-1">
                      Adresse
                    </p>
                    <p className="text-sm text-amber-50 font-light">
                      Möbelstraße 42
                      <br />
                      10115 Berlin
                      <br />
                      Deutschland
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-amber-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-amber-100/60 uppercase tracking-wider font-light mb-1">
                      Öffnungszeiten
                    </p>
                    <p className="text-sm text-amber-50 font-light">
                      Mo-Fr: 10:00 - 18:00
                      <br />
                      Sa: 11:00 - 16:00
                      <br />
                      So: Geschlossen
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-16">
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
