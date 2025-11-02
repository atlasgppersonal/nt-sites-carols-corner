"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CalendarCheck } from "lucide-react";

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
  )
}

export function FloatingBookingButton() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg z-50 bg-accent hover:bg-accent/90 text-accent-foreground"
          size="icon"
        >
          <CalendarCheck className="h-8 w-8" />
          <span className="sr-only">Book a Free Trial</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>Schedule Your Free Trial Class</DialogTitle>
        </DialogHeader>
        <BookingWidget />
      </DialogContent>
    </Dialog>
  );
}
