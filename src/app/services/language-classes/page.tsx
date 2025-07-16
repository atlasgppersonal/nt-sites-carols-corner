import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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

const features = [
  "Small group sizes (max 6 students)",
  "Native, certified instructors",
  "Interactive and conversational methodology",
  "All learning materials included",
  "Flexible scheduling options",
  "Weekly cultural activities",
];

const pricing = [
    { tier: 'Group Classes', price: '$15', period: '/ hour', description: 'Learn in a dynamic and social environment.' },
    { tier: 'Private Lessons', price: '$35', period: '/ hour', description: 'Personalized one-on-one instruction tailored to your needs.' },
    { tier: 'Online Courses', price: '$25', period: '/ hour', description: 'Flexible learning from anywhere in the world.' },
];

export default function LanguageClassesPage() {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-20 text-center">
        <div className="container">
          <h1 className="font-headline text-5xl font-bold">Spanish Language Classes</h1>
          <p className="mt-4 text-xl max-w-3xl mx-auto">
            Immerse yourself in the Spanish language with our expert-led classes designed for all levels.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-4xl font-bold">Why Learn With Us?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our classes go beyond grammar and vocabulary. We focus on real-world communication, helping you to confidently speak Spanish from day one. Our curriculum is built around practical situations you'll encounter while living and traveling in a Spanish-speaking country.
            </p>
            <ul className="mt-6 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center text-lg">
                  <CheckCircle className="h-6 w-6 text-accent mr-3" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
             <Dialog>
                <DialogTrigger asChild>
                    <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">Book Your Free Trial</Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0">
                    <DialogHeader className="p-6 pb-0"><DialogTitle>Schedule Your Free Trial Class</DialogTitle></DialogHeader>
                    <BookingWidget />
                </DialogContent>
            </Dialog>
          </div>
          <div>
            <Image
              src="https://placehold.co/600x450.png"
              alt="Students in a Spanish class"
              width={600}
              height={450}
              className="rounded-lg shadow-lg"
              data-ai-hint="classroom teaching"
            />
          </div>
        </div>
      </section>

       <section className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">Pricing &amp; Plans</h2>
            <p className="text-lg text-muted-foreground mt-2">
              Choose the plan that's right for you.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan) => (
                <Card key={plan.tier} className="text-center">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">{plan.tier}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{plan.price}<span className="text-lg font-normal text-muted-foreground">{plan.period}</span></p>
                        <p className="mt-4 text-muted-foreground">{plan.description}</p>
                        <Button className="mt-6 w-full bg-primary hover:bg-primary/90 text-primary-foreground">Sign Up Now</Button>
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
