import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle, PartyPopper, Globe, MessageSquare } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const highlights = [
    { icon: <MessageSquare className="h-8 w-8 text-primary"/>, title: 'Intensive Spanish', description: 'Daily project-based language lessons.' },
    { icon: <Globe className="h-8 w-8 text-primary"/>, title: 'Cultural Trips', description: 'Explore Medellín and its surroundings.' },
    { icon: <PartyPopper className="h-8 w-8 text-primary"/>, title: 'Fun Activities', description: 'Salsa dancing, cooking classes, and more.' },
    { icon: <CheckCircle className="h-8 w-8 text-primary"/>, title: 'All-Inclusive', description: 'Accommodation, meals, and activities included.' },
];

export default function CampsPage() {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-20 text-center">
        <div className="container">
          <h1 className="font-headline text-5xl font-bold">Seasonal Camps</h1>
          <p className="mt-4 text-xl max-w-3xl mx-auto">
            An unforgettable immersion experience. Combine intensive Spanish learning with cultural adventures in our Summer &amp; Winter camps.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
           <div>
            <Image
              src="https://placehold.co/600x450.png"
              alt="Group of students on an excursion"
              width={600}
              height={450}
              className="rounded-lg shadow-lg"
              data-ai-hint="group travel"
            />
          </div>
          <div>
            <h2 className="font-headline text-4xl font-bold">Live the Language</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our seasonal camps are the ultimate way to accelerate your Spanish and fall in love with Colombian culture. Designed for teens and young adults, our program is a perfect balance of structured learning and spontaneous adventure.
            </p>
            <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">Register for Next Camp</Button>
          </div>
        </div>
      </section>

       <section className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">Program Highlights</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight) => (
                <div key={highlight.title} className="text-center">
                    <div className="flex justify-center mb-4">{highlight.icon}</div>
                    <h3 className="font-headline text-2xl font-bold">{highlight.title}</h3>
                    <p className="mt-2 text-muted-foreground">{highlight.description}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-4xl mx-auto">
           <h2 className="font-headline text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
           <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="font-headline text-lg">What ages are the camps for?</AccordionTrigger>
                <AccordionContent>
                  Our camps are primarily designed for teens and young adults aged 16-22. We ensure participants are grouped with peers of a similar age.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="font-headline text-lg">What is the duration of the camps?</AccordionTrigger>
                <AccordionContent>
                  Camps typically run for 2, 3, or 4 weeks. You can choose the duration that best fits your schedule. Our Summer Camp is in July and Winter Camp is in December/January.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="font-headline text-lg">What is the required Spanish level?</AccordionTrigger>
                <AccordionContent>
                  All levels are welcome! We conduct a placement test upon arrival to place you in the correct class, from absolute beginner to advanced.
                </AccordionContent>
              </AccordionItem>
               <AccordionItem value="item-4">
                <AccordionTrigger className="font-headline text-lg">What's included in the price?</AccordionTrigger>
                <AccordionContent>
                  The camp fee is all-inclusive, covering your Spanish classes, learning materials, accommodation (homestay or shared apartment), most meals, all scheduled activities and excursions, and airport transfer.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
        </div>
      </section>
    </div>
  );
}
