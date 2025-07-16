import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from "@/components/ui/dialog";

function BookingWidget() {
  return (
    <div className="w-full h-[600px]">
       <iframe
          src="https://calendly.com/your-username/30min"
          width="100%"
          height="100%"
          frameBorder="0"
          title="Calendly Booking"
        ></iframe>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black/50 z-10" />
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="A bustling and vibrant European street market with colorful buildings."
        layout="fill"
        objectFit="cover"
        className="z-0"
        data-ai-hint="street market"
      />
      <div className="relative z-20 text-center p-4">
        <h1 className="font-headline text-5xl md:text-7xl font-bold drop-shadow-lg">
          Connect, Learn, and Grow
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-md">
          Immerse yourself in language, share a dynamic co-working space, and experience a vibrant culture with Caro's Conversation Corner.
        </p>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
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
    </section>
  );
}
