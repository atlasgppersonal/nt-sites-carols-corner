import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle, Wifi, Coffee, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const amenities = [
  "High-speed fiber optic internet",
  "Comfortable ergonomic chairs and desks",
  "Private meeting rooms and phone booths",
  "Unlimited freshly brewed Colombian coffee",
  "Vibrant community of professionals",
  "Networking events and workshops",
];

const plans = [
    { name: 'Day Pass', price: '$15', period: 'per day', features: ['Flexible desk access', 'High-speed Wi-Fi', 'Free coffee'] },
    { name: 'Weekly Pass', price: '$60', period: 'per week', features: ['Everything in Day Pass', '2 hours of meeting room access', 'Printing credits'] },
    { name: 'Monthly Membership', price: '$200', period: 'per month', features: ['Everything in Weekly Pass', 'Dedicated desk option', 'Unlimited meeting room access', '24/7 access'] },
]

export default function CoWorkingPage() {
  return (
    <div>
      <section className="bg-secondary py-20 text-center">
        <div className="container">
          <h1 className="font-headline text-5xl font-bold">Co-working in Medellín</h1>
          <p className="mt-4 text-xl text-secondary-foreground max-w-3xl mx-auto">
            Your productive and inspiring workspace in the heart of the city. Connect, create, and collaborate.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-4xl font-bold">Designed for Productivity</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Whether you're a digital nomad, a freelancer, or a remote worker, our co-working space provides the perfect blend of a professional environment and a welcoming community. Focus on your work and let us handle the rest.
            </p>
            <ul className="mt-6 space-y-3">
              {amenities.slice(0, 3).map((amenity) => (
                <li key={amenity} className="flex items-center text-lg">
                  <CheckCircle className="h-6 w-6 text-primary mr-3" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">Join Our Community</Button>
          </div>
           <div>
            <Image
              src="https://placehold.co/600x450.png"
              alt="Modern co-working space"
              width={600}
              height={450}
              className="rounded-lg shadow-lg"
              data-ai-hint="coworking space"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">Membership Plans</h2>
             <p className="text-lg text-muted-foreground mt-2">
              Flexible options for every need.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan) => (
                <Card key={plan.name} className="flex flex-col text-center">
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
                        <p className="text-4xl font-bold mt-2">{plan.price}<span className="text-lg font-normal text-muted-foreground">{plan.period}</span></p>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <ul className="space-y-2 text-muted-foreground">
                            {plan.features.map(feature => <li key={feature}>{feature}</li>)}
                        </ul>
                    </CardContent>
                    <div className="p-6 pt-0">
                         <Button className="mt-6 w-full bg-accent hover:bg-accent/90 text-accent-foreground">Get Started</Button>
                    </div>
                </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
