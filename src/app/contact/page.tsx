"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission logic
    alert("Thank you for your message!");
  };

  return (
    <div>
      <section className="bg-secondary py-20 text-center">
        <div className="container">
          <h1 className="font-headline text-5xl font-bold">Get In Touch</h1>
          <p className="mt-4 text-xl text-secondary-foreground max-w-3xl mx-auto">
            We're here to answer any questions you may have. Reach out to us and we'll respond as soon as we can.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-12">
          <Card>
            <CardContent className="p-8">
              <h2 className="font-headline text-3xl font-bold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john.doe@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Your message here..." rows={5} />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Send Message</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-8">
             <div>
                <h3 className="font-headline text-2xl font-bold">Contact Information</h3>
                <div className="mt-4 space-y-4 text-lg">
                    <div className="flex items-center gap-4">
                        <MapPin className="h-6 w-6 text-primary"/>
                        <span>123 Calle, El Poblado, Medellín, Colombia</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Mail className="h-6 w-6 text-primary"/>
                        <a href="mailto:hola@linguahub.co" className="hover:text-primary">hola@linguahub.co</a>
                    </div>
                    <div className="flex items-center gap-4">
                        <Phone className="h-6 w-6 text-primary"/>
                        <a href="tel:+571234567890" className="hover:text-primary">+57 (123) 456-7890</a>
                    </div>
                </div>
            </div>
            <div>
              <h3 className="font-headline text-2xl font-bold mb-4">Our Location</h3>
              <div className="aspect-video w-full">
                <Image 
                    src="https://placehold.co/600x400.png"
                    alt="Map showing LinguaHub location"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg w-full h-full object-cover"
                    data-ai-hint="city map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
