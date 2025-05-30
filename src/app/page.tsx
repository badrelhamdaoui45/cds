import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CalendarDays, Users, ShieldCheck, Info, Rss } from 'lucide-react';
import { getUpcomingEvents } from '@/lib/eventsData';

export default function HomePage() {
  const upcomingEvents = getUpcomingEvents();
  const nextEvent = upcomingEvents.length > 0 ? upcomingEvents[0] : null;

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[70vh] rounded-lg overflow-hidden shadow-xl">
        <Image
          src="https://placehold.co/1600x900.png"
          alt="Dynamic hero image of a Bike Brothers event"
          layout="fill"
          objectFit="cover"
          priority
          data-ai-hint="motorcycle event community"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-md mb-4">
            The Bike Brothers Hub
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 drop-shadow-sm mb-8 max-w-3xl">
            Bringing the Community Together Through the Love of Wheels and Festivities. Celebrating Durtal&apos;s Passion for Motorcycles, Cars, and Community Spirit since 2010.
          </p>
          <div className="space-x-4">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/events">Explore Events</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-accent text-accent hover:bg-accent/10">
              <Link href="/support">Get Involved</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Event Highlight */}
      {nextEvent && (
        <section>
          <h2 className="text-3xl font-semibold mb-6 text-center text-primary">Next Big Gathering!</h2>
          <Card className="shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
            {nextEvent.images && nextEvent.images.length > 0 && (
              <div className="relative h-64 w-full">
                <Image 
                  src={nextEvent.images[0].url} 
                  alt={nextEvent.images[0].alt} 
                  layout="fill" 
                  objectFit="cover"
                  data-ai-hint={nextEvent.images[0].dataAiHint || "event banner"}
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-2xl text-primary">{nextEvent.name}</CardTitle>
              <CardDescription className="text-lg">
                {nextEvent.displayDate} | {nextEvent.time} | {nextEvent.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{nextEvent.description}</p>
            </CardContent>
            <CardFooter>
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href={`/events/${nextEvent.slug}`}>Learn More & Join Us</Link>
              </Button>
            </CardFooter>
          </Card>
        </section>
      )}
      
      <Separator />

      {/* About Us Summary */}
      <section className="text-center">
        <h2 className="text-3xl font-semibold mb-4">Our Passion, Our Community</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
          Founded in January 2010, The Bike Brothers is a volunteer-driven association dedicated to fostering community spirit and celebrating vehicle culture in Durtal and beyond. We organize engaging, family-friendly events for all ages.
        </p>
        <Button variant="outline" asChild>
          <Link href="/about">Discover Our Story</Link>
        </Button>
      </section>

      <Separator />

      {/* Key Features / Calls to Action */}
      <section>
        <h2 className="text-3xl font-semibold mb-8 text-center">What We Offer</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <CalendarDays className="h-12 w-12 mx-auto text-primary mb-2" />
              <CardTitle>Exciting Events</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Motorcycle, car, and truck gatherings, biker games, medieval entertainment, and more!</p>
            </CardContent>
            <CardFooter className="justify-center">
              <Button variant="link" asChild className="text-primary">
                <Link href="/events">View Event Calendar</Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="h-12 w-12 mx-auto text-primary mb-2" />
              <CardTitle>Volunteer Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Join our passionate team of volunteers and make a difference in our community events.</p>
            </CardContent>
            <CardFooter className="justify-center">
              <Button variant="link" asChild className="text-primary">
                <Link href="/support">Become a Volunteer</Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <Rss className="h-12 w-12 mx-auto text-primary mb-2" />
              <CardTitle>Stay Updated</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Get the latest news, event updates, and see photos from our past gatherings.</p>
            </CardContent>
            <CardFooter className="justify-center">
              <Button variant="link" asChild className="text-primary">
                <Link href="/gallery">Visit Gallery</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
