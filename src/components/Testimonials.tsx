"use client";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  text: string;
  image: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maria Weber",
    title: "Innenarchitektin",
    text: "Die Qualität der NORDFOLK Stühle ist außergewöhnlich. Meine Kunden sind stets begeistert von der Handwerkskunst und dem zeitlosen Design. Eine klare Empfehlung!",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
  },
  {
    id: 2,
    name: "Thomas Müller",
    title: "Restaurantbesitzer",
    text: "Wir haben die STOCKHOLM SESSEL für unser Restaurant gekauft. Sie sind nicht nur wunderschön, sondern auch unglaublich komfortabel. Unsere Gäste lieben sie.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
  },
  {
    id: 3,
    name: "Anna Schmidt",
    title: "Privatkundin",
    text: "Seit Jahre bin ich auf der Suche nach dem perfekten Stuhl für mein Wohnzimmer. NORDFOLK hat meine Erwartungen übertroffen. Ein Investment für Generationen!",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-amber-950 via-slate-900 to-amber-950">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="mb-6 inline-block">
            <p className="text-amber-400 text-xs tracking-[0.3em] font-light uppercase">
              Was unsere Kunden sagen
            </p>
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-4 mx-auto"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-amber-50 mb-4">
            Kundenbewertungen
          </h2>
          <p className="text-amber-100/70 font-light text-lg max-w-2xl mx-auto">
            Lesen Sie, was unsere zufriedenen Kunden über NORDFOLK sagen
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative group bg-gradient-to-br from-amber-900/30 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-8 transition-all duration-500 hover:border-amber-600/50 hover:shadow-2xl hover:shadow-amber-900/30"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-6 text-amber-600/30 opacity-20 group-hover:opacity-40 transition-opacity">
                <svg
                  className="w-12 h-12"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.25-2-7-2S0 3.75 0 5v7c0 1.5 5 4 7 4s4 .5 4-2V5c0-1.25-4.25-2-7-2s-7 .75-7 2v12c0 1.5 5 2 7 2z"></path>
                </svg>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                  </svg>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-amber-100/80 font-light leading-relaxed mb-8 text-sm">
                "{testimonial.text}"
              </p>

              {/* Divider */}
              <div className="border-t border-amber-800/30 pt-6 flex items-center gap-4">
                {/* Customer Image */}
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border border-amber-700/50"
                />

                {/* Customer Info */}
                <div>
                  <p className="text-amber-50 font-light text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-amber-400/70 font-light text-xs uppercase tracking-wider">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-amber-900/40 to-slate-900/40 backdrop-blur-sm border border-amber-800/30 rounded-sm p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <p className="text-4xl font-light text-amber-300 mb-2">4.9/5</p>
              <p className="text-sm text-amber-100/60 uppercase tracking-widest font-light">
                Durchschnittliche Bewertung
              </p>
            </div>
            <div>
              <p className="text-4xl font-light text-amber-300 mb-2">2,400+</p>
              <p className="text-sm text-amber-100/60 uppercase tracking-widest font-light">
                Zufriedene Kunden
              </p>
            </div>
            <div>
              <p className="text-4xl font-light text-amber-300 mb-2">98%</p>
              <p className="text-sm text-amber-100/60 uppercase tracking-widest font-light">
                Weiterempfehlung
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
