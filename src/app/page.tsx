import { Hero } from "@/components/home/Hero";
import { ServiceCards } from "@/components/home/ServiceCards";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ServiceCards />
      <div className="py-12">
        <Separator />
      </div>
      <TestimonialCarousel />
    </div>
  );
}
