"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-slate-900">
      {/* Hero Section */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          {/* Image */}
          <div className="relative h-96 md:h-[500px] overflow-hidden rounded-sm bg-gradient-to-br from-amber-900 to-slate-900">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop"
              alt="Nordic Furniture Design"
              className="w-full h-full object-cover grayscale opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>

          {/* Content */}
          <div>
            <div className="mb-6">
              <p className="text-amber-400 text-xs tracking-[0.3em] font-light uppercase">
                Über Uns
              </p>
              <div className="h-px w-20 bg-gradient-to-r from-amber-500 to-transparent mt-4"></div>
            </div>
            <h1 className="text-4xl md:text-5xl font-light text-amber-50 mb-6">
              Tradition trifft Moderne
            </h1>
            <p className="text-amber-100/70 font-light text-lg leading-relaxed mb-6">
              Seit 1952 kreieren wir in unserem Atelier in Skandinavien
              Möbelstücke, die mehr sind als nur Sitzmöbel. Jeder Stuhl erzählt
              eine Geschichte — eine Geschichte von Handwerk, Hingabe und
              Leidenschaft.
            </p>
            <p className="text-amber-100/60 font-light text-base leading-relaxed">
              Wir glauben, dass luxuriöse Möbel nicht nur schön sein müssen,
              sondern auch von Generationen genossen werden können. Deshalb
              arbeiten wir ausschließlich mit nachhaltigen Materialien und
              traditionellen Handwerkstechniken.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {/* Feature 1 */}
          <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-8">
            <div className="flex items-center justify-center w-12 h-12 bg-amber-600/20 rounded-sm mb-6">
              <svg
                className="w-6 h-6 text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-light text-amber-50 mb-3">
              Handwerkliche Perfektion
            </h3>
            <p className="text-amber-100/60 font-light text-sm leading-relaxed">
              Jeder Stuhl wird von erfahrenen Handwerkern gefertigt, die
              generationenlang ihr Wissen weitergeben. Qualität ist nicht
              verhandelbar.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-8">
            <div className="flex items-center justify-center w-12 h-12 bg-amber-600/20 rounded-sm mb-6">
              <svg
                className="w-6 h-6 text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-light text-amber-50 mb-3">
              Nachhaltige Materialien
            </h3>
            <p className="text-amber-100/60 font-light text-sm leading-relaxed">
              Wir verwenden nur FSC-zertifizierte Hölzer und ökologisch
              verträgliche Stoffe. Die Natur ist unser Partner, nicht unser
              Gegner.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-8">
            <div className="flex items-center justify-center w-12 h-12 bg-amber-600/20 rounded-sm mb-6">
              <svg
                className="w-6 h-6 text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-light text-amber-50 mb-3">
              Langfristiges Vergnügen
            </h3>
            <p className="text-amber-100/60 font-light text-sm leading-relaxed">
              Ein NORDFOLK Stuhl ist eine Investition für die Ewigkeit. Vererben
              Sie ein Meisterwerk an die nächste Generation.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-gradient-to-br from-amber-900/20 to-slate-900/30 border border-amber-800/20 rounded-sm p-12 mb-24">
          <h2 className="text-3xl md:text-4xl font-light text-amber-50 mb-8 text-center">
            Unsere Philosophie
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-light text-amber-400 mb-4">
                Für die Familie
              </h3>
              <p className="text-amber-100/70 font-light leading-relaxed">
                Ein guter Stuhl ist mehr als Möbel — er ist der Ort, wo Familien
                zusammenkommen, wo Geschichten erzählt werden, wo das Leben
                stattfindet. Unsere Stühle sind dafür gemacht, geliebt und
                gelebt zu werden.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-light text-amber-400 mb-4">
                Luxus ohne Kitsch
              </h3>
              <p className="text-amber-100/70 font-light leading-relaxed">
                Luxus bedeutet für uns nicht, protzig zu sein. Es bedeutet
                Einfachheit, die schwer zu erreichen ist. Jede Linie, jede Kurve
                hat einen Zweck. Materialien sprechen für sich selbst — ohne
                Verzerrung.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-12">
        <div className="text-center">
          <p className="text-amber-100/70 font-light text-lg mb-8">
            Bereit, ein Stück nordischer Tradition nach Hause zu bringen?
          </p>
          <Link
            href="/stuehle"
            className="inline-block px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:shadow-lg hover:shadow-amber-900/40"
          >
            Kollektion Entdecken
          </Link>
        </div>
      </div>
    </div>
  );
}
