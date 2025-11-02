"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState, useEffect } from "react";

const images = [
  {
    src: "/images/study_space_children_2.png",
    alt: "Children happily learning",
  },
  {
    src: "/images/coworking_space_2.png",
    alt: "Professionals in a coworking space",
  },
  {
    src: "/images/QX8ExzgHllBH.jpg",
    alt: "People interacting",
  },
];

function BookingWidget() {
  return (
    <div className="w-full h-[600px]">
      <iframe
        src="https://calendly.com/caroscornermedellin"
        width="100%"
        height="100%"
        frameBorder="0"
        title="Calendly Booking"
      ></iframe>
    </div>
  );
}

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-white">
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          // layout and objectFit are replaced by fill and object-cover classes
          fill
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out object-cover ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
          priority={index === 0} // Prioritize loading the first image
        />
      ))}
      <div className="absolute inset-0 bg-black/50 z-10" />
      {/* Content wrapper with container classes */}
      <div className="relative z-20 w-full text-center">
        <div className="main-content-wrapper">
          <h1 className="font-headline text-5xl md:text-7xl font-bold drop-shadow-lg">
            Connect, Learn, and Grow
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-md">
            Immerse yourself in language, share a dynamic co-working space, and
            experience a vibrant culture with Caro's Conversation Corner.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Book a Free Trial
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl p-0">
              <DialogHeader className="p-6 pb-0">
                <DialogTitle>Schedule Your Free Trial Class</DialogTitle>
              </DialogHeader>
              <BookingWidget />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
