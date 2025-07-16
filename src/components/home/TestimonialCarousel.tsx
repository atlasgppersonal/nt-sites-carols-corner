"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Johnson",
    avatar: "AJ",
    image: "https://placehold.co/100x100.png",
    title: "A Life-Changing Experience!",
    review: "The teachers are amazing, patient, and make learning so much fun. The co-working space was perfect for getting my work done. I can't recommend Caro's Conversation Corner enough!",
    rating: 5,
  },
  {
    name: "Maria Garcia",
    avatar: "MG",
    image: "https://placehold.co/100x100.png",
    title: "Best Place in Town",
    review: "I joined for the after-school program for my kids, and they love it! The staff is friendly, and the environment is safe and stimulating. I've even started taking beginner classes myself.",
    rating: 5,
  },
  {
    name: "Sam Chen",
    avatar: "SC",
    image: "https://placehold.co/100x100.png",
    title: "Incredible Community",
    review: "As a digital nomad, finding Caro's was a game-changer. Fast Wi-Fi, great coffee, and a community of like-minded people. The weekly events are a huge plus.",
    rating: 5,
  },
   {
    name: "Emily White",
    avatar: "EW",
    image: "https://placehold.co/100x100.png",
    title: "Summer Camp Was a Blast",
    review: "My son attended the summer camp and had an unforgettable time. He made friends from all over the world and his language skills improved dramatically. We'll be back next year!",
    rating: 5,
  },
];

export function TestimonialCarousel() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold">What Our Community Says</h2>
          <p className="text-lg text-muted-foreground mt-2">
            Stories from students, professionals, and families.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center text-center p-6">
                      <Avatar className="mb-4 h-16 w-16">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait"/>
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <h3 className="font-bold font-headline text-lg">{testimonial.name}</h3>
                      <div className="flex justify-center my-2">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground italic">"{testimonial.review}"</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
