import { Hero } from "@/components/home/Hero";
import { ServiceCards } from "@/components/home/ServiceCards";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ServiceCards />
      <TestimonialCarousel />
    </div>
  );
}
