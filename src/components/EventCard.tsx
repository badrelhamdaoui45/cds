import Link from 'next/link';
import Image from 'next/image';
import type { Event } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarDays, MapPin, Info } from 'lucide-react';

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {event.images && event.images.length > 0 && (
        <div className="relative h-56 w-full">
          <Image
            src={event.images[0].url}
            alt={event.images[0].alt}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={event.images[0].dataAiHint || "event image"}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-xl md:text-2xl text-primary">{event.name}</CardTitle>
        <CardDescription className="text-sm md:text-base">
          <div className="flex items-center gap-2 mt-1">
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
            <span>{event.displayDate} | {event.time}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{event.location}</span>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground line-clamp-3">{event.description}</p>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href={`/events/${event.slug}`}>
            <Info className="mr-2 h-4 w-4" /> View Details
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
