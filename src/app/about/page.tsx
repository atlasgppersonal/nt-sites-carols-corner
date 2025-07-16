import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AboutPage() {
  return (
    <div>
      <section className="bg-secondary py-20 text-center">
        <div className="container">
          <h1 className="font-headline text-5xl font-bold">About LinguaHub</h1>
          <p className="mt-4 text-xl text-secondary-foreground max-w-3xl mx-auto">
            More than just a school, we are a vibrant community hub for learners, creators, and explorers in the heart of Medellín.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-4xl font-bold">Our Mission</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our mission is to provide an immersive and supportive environment where individuals can master the Spanish language, achieve their professional goals, and connect deeply with the local culture. We believe in learning through experience, connection, and community.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              From our dynamic language classes and productive co-working spaces to our engaging after-school programs and cultural camps, every aspect of LinguaHub is designed to foster growth, understanding, and friendship.
            </p>
          </div>
          <div>
            <Image
              src="https://placehold.co/600x400.png"
              alt="A group of people collaborating"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
              data-ai-hint="team collaboration"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">Meet the Team</h2>
            <p className="text-lg text-muted-foreground mt-2">
              The passionate individuals behind your Medellín experience.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder for team members */}
            {[
              { name: 'Sofia Vega', role: 'Founder & Director', avatar: 'SV', image: 'https://placehold.co/100x100.png' },
              { name: 'Mateo Rojas', role: 'Lead Instructor', avatar: 'MR', image: 'https://placehold.co/100x100.png' },
              { name: 'Isabella Rios', role: 'Community Manager', avatar: 'IR', image: 'https://placehold.co/100x100.png' },
            ].map(member => (
               <Card key={member.name} className="text-center">
                 <CardContent className="p-6">
                   <Avatar className="mx-auto mb-4 h-24 w-24">
                     <AvatarImage src={member.image} alt={member.name} data-ai-hint="person smiling"/>
                     <AvatarFallback>{member.avatar}</AvatarFallback>
                   </Avatar>
                   <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                   <p className="text-primary">{member.role}</p>
                 </CardContent>
               </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
