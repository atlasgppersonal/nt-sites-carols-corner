import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Users, BookOpen } from "lucide-react";

const programDetails = [
  { icon: <BookOpen className="h-8 w-8 text-primary"/>, title: 'Homework Help', description: 'Dedicated time and support for school assignments.' },
  { icon: <CheckCircle className="h-8 w-8 text-primary"/>, title: 'Spanish Immersion', description: 'Fun, game-based language learning.' },
  { icon: <Users className="h-8 w-8 text-primary"/>, title: 'Cultural Activities', description: 'Arts, crafts, music, and dance from Colombia.' },
  { icon: <Clock className="h-8 w-8 text-primary"/>, title: 'Safe &amp; Supervised', description: 'A secure and supportive environment for all children.' },
];

export default function AfterSchoolPage() {
  return (
    <div>
      <section className="bg-accent text-accent-foreground py-20 text-center">
        <div className="container">
          <h1 className="font-headline text-5xl font-bold">After-School Programs</h1>
          <p className="mt-4 text-xl max-w-3xl mx-auto">
            A fun, safe, and enriching environment for your child to learn and grow after the school day ends.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
           <div>
            <Image
              src="https://placehold.co/600x450.png"
              alt="Children playing and learning"
              width={600}
              height={450}
              className="rounded-lg shadow-lg"
              data-ai-hint="children learning"
            />
          </div>
          <div>
            <h2 className="font-headline text-4xl font-bold">Nurturing Curiosity &amp; Confidence</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our after-school program is more than just childcare. It's a place where children can explore their interests, develop new skills, and build lasting friendships in a bilingual setting. We provide a balanced mix of academic support, creative expression, and playful learning.
            </p>
            <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">Enroll Now</Button>
          </div>
        </div>
      </section>

       <section className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">What We Offer</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {programDetails.map((detail) => (
                <div key={detail.title} className="text-center">
                    <div className="flex justify-center mb-4">{detail.icon}</div>
                    <h3 className="font-headline text-2xl font-bold">{detail.title}</h3>
                    <p className="mt-2 text-muted-foreground">{detail.description}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container text-center">
           <h2 className="font-headline text-4xl font-bold">Program Schedule &amp; Pricing</h2>
           <p className="text-lg text-muted-foreground mt-2 mb-8">
              Flexible options to fit your family's needs.
            </p>
            <div className="max-w-2xl mx-auto text-left border p-8 rounded-lg">
                <p><strong>Ages:</strong> 6 - 12 years old</p>
                <p><strong>Hours:</strong> Monday - Friday, 3:00 PM - 6:00 PM</p>
                <p className="mt-4"><strong>Weekly Rate:</strong> $120 USD</p>
                <p><strong>Monthly Rate:</strong> $400 USD (Save $80!)</p>
                <p className="mt-4 text-sm text-muted-foreground">Includes all materials and a healthy snack.</p>
            </div>
            <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
                <a href="/contact">Contact Us for More Info</a>
            </Button>
        </div>
      </section>
    </div>
  );
}
