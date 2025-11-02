import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Library, School, Laptop, SunSnow, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Library className="h-10 w-10 text-primary" />,
    title: "Language Classes",
    description:
      "Master Spanish with our expert instructors in small, interactive group settings or private lessons.",
    href: "/services/language-classes",
  },
  {
    icon: <School className="h-10 w-10 text-primary" />,
    title: "After-School Programs",
    description:
      "Engaging and educational activities for children and teens to learn and grow after school hours.",
    href: "/services/after-school",
  },
  {
    icon: <Laptop className="h-10 w-10 text-primary" />,
    title: "Co-working Spaces",
    description:
      "A vibrant and productive environment for digital nomads and professionals to work and connect.",
    href: "/services/co-working",
  },
  {
    icon: <SunSnow className="h-10 w-10 text-primary" />,
    title: "Seasonal Camps",
    description:
      "Immersive summer and winter camps filled with language learning, cultural activities, and fun.",
    href: "/services/camps",
  },
];

export function ServiceCards() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need for your journey in Medellín.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="flex flex-col text-center items-center border border-slate-200/60 hover:shadow-lg hover:-translate-y-2 transition-transform duration-300"
            >
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="font-headline text-2xl mt-4">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <Button asChild variant="ghost" className="text-primary hover:text-primary">
                  <Link href={service.href}>
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
