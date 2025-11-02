"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

export function TestimonialCarousel() {
  const testimonials = [
    {
      name: "Alex Johnson",
      avatar: "AJ",
      image: "/images/alex_johnson.png",
      title: "A Life-Changing Experience!",
      review:
        "The teachers are amazing, patient, and make learning so much fun. The co-working space was perfect for getting my work done. I can't recommend Caro's Conversation Corner enough!",
      rating: 5,
    },
    {
      name: "Maria Garcia",
      avatar: "MG",
      image: "/images/maria_garcia.png",
      title: "Best Place in Town",
      review:
        "I joined for the after-school program for my kids, and they love it! The staff is friendly, and the environment is safe and stimulating. I've even started taking beginner classes myself.",
      rating: 5,
    },
    {
      name: "Sam Chen",
      avatar: "SC",
      image: "/images/sam_chen.png",
      title: "Incredible Community",
      review:
        "As a digital nomad, finding Caro's was a game-changer. Fast Wi-Fi, great coffee, and a community of like-minded people. The weekly events are a huge plus.",
      rating: 5,
    },
    {
      name: "Emily White",
      avatar: "EW",
      image: "/images/emily_white.png",
      title: "Finally Fluent!",
      review:
        "I've tried learning Spanish for years, but nothing clicked until I joined Caro's. The immersive approach and cultural activities made all the difference. Highly recommend!",
      rating: 5,
    },
  ];

  return (
    <section className="bg-secondary py-20">
      <div className="container mx-auto">
        <h2 className="text-center font-headline text-4xl font-bold mb-16">
          What Our Community Says
        </h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center text-center p-8">
                      <Avatar className="mb-4 h-24 w-24">
                        <AvatarImage
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="object-cover"
                        />
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <h3 className="font-bold font-headline text-xl mb-1">
                        {testimonial.name}
                      </h3>
                      <div className="flex justify-center my-2">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 text-yellow-400 fill-yellow-400"
                          />
                        ))}
                      </div>
                      <p className="text-base text-muted-foreground italic mt-4">
                        &ldquo;{testimonial.review}&rdquo;
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 fill-black" />
          <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 fill-black" />
        </Carousel>
      </div>
    </section>
  );
}
