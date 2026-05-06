"use client";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-gradient-to-b from-amber-950 via-amber-900 to-slate-900 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-amber-800/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-amber-700/10 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 text-center">
        {/* Tagline */}
        <div className="mb-8 inline-block">
          <p className="text-amber-400 py-1 text-xs tracking-[0.3em] font-light uppercase">
            Skandinavisches Design • Handgefertigt
          </p>
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-4 mx-auto"></div>
        </div>

        {/* Main Headline */}
        <h1 className="mb-6 text-5xl md:text-7xl font-light text-amber-50 leading-tight">
          Zeitlose Eleganz für Ihr Zuhause
        </h1>

        {/* Subtitle */}
        <p className="mb-12 text-lg md:text-xl text-amber-100/80 font-light leading-relaxed max-w-2xl mx-auto">
          Entdecken Sie unsere exklusive Kollektion skandinavischer Stühle, die
          perfekte Handwerkskunst mit modernem Design verbinden.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button type="button"
          onClick={() => router.push("/stuehle")} className=" cursor-pointer px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:shadow-2xl hover:shadow-amber-900/50">
            Kollektion Erkunden
          </button>
          <button type="button" onClick={() => router.push("/stuehle")} className=" cursor-pointer px-8 py-4 border border-amber-500/50 text-amber-50 rounded-sm font-light tracking-widest text-sm uppercase transition-all duration-300 hover:bg-amber-950/50 hover:border-amber-400">
            Mehr Erfahren
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-3 gap-8 pt-12 border-t border-amber-800/30">
          <div>
            <p className="text-2xl font-light text-amber-300">100%</p>
            <p className="text-xs text-amber-100/60 uppercase tracking-widest mt-2">
              Handgefertigt
            </p>
          </div>
          <div>
            <p className="text-2xl font-light text-amber-300">25+</p>
            <p className="text-xs text-amber-100/60 uppercase tracking-widest mt-2">
              Jahre Erfahrung
            </p>
          </div>
          <div>
            <p className="text-2xl font-light text-amber-300">∞</p>
            <p className="text-xs text-amber-100/60 uppercase tracking-widest mt-2">
              Lebenslange Qualität
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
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
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
