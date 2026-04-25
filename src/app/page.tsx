import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Products />
      <Testimonials />
    </main>
  );
}
