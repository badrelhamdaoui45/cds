import Image from 'next/image';
import Link from 'next/link';
import { getPastEvents } from '@/lib/eventsData';
import type { Event } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Camera, Video, Image as ImageIcon } from 'lucide-react';

export default function GalleryPage() {
  const pastEventsWithMedia = getPastEvents().filter(event => event.images && event.images.length > 0);

  // Collect a few highlight images from all past events
  const highlightImages: { src: string; alt: string; eventName: string; eventSlug: string; dataAiHint?: string }[] = [];
  pastEventsWithMedia.forEach(event => {
    if (event.images) {
      // Take first 1-2 images from each event for highlights
      event.images.slice(0, 2).forEach(img => {
        if (highlightImages.length < 12) { // Limit total highlights
          highlightImages.push({ src: img.url, alt: img.alt, eventName: event.name, eventSlug: event.slug, dataAiHint: img.dataAiHint });
        }
      });
    }
  });

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Event Gallery</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Relive the Excitement: Capturing Moments from Our Unforgettable Gatherings.
        </p>
      </section>

      <Separator />

      {highlightImages.length > 0 && (
        <section>
          <h2 className="text-3xl font-semibold mb-6 text-center">Recent Highlights</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {highlightImages.map((image, index) => (
              <Link key={index} href={`/events/${image.eventSlug}`} className="block group">
                <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-square relative">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-500 group-hover:scale-110"
                      data-ai-hint={image.dataAiHint || "event highlight"}
                    />
                  </div>
                  <CardContent className="p-3 text-center flex-grow">
                    <p className="text-sm font-medium text-primary group-hover:underline">{image.eventName}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}
      
      <Separator />

      <section>
        <h2 className="text-3xl font-semibold mb-8 text-center">Browse by Event</h2>
        {pastEventsWithMedia.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEventsWithMedia.map((event) => (
              <Link key={event.id} href={`/events/${event.slug}`} className="block group">
                <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  {event.images && event.images.length > 0 && (
                    <div className="relative h-52 w-full">
                      <Image
                        src={event.images[0].url}
                        alt={`Thumbnail for ${event.name}`}
                        layout="fill"
                        objectFit="cover"
                        className="transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={event.images[0].dataAiHint || "event thumbnail"}
                      />
                       <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Camera className="h-12 w-12 text-white" />
                      </div>
                    </div>
                  )}
                  <CardHeader className="flex-grow">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{event.name}</CardTitle>
                    <CardDescription>{event.displayDate}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button variant="link" className="text-accent p-0">View Gallery & Details &rarr;</Button>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground text-lg">
            Our event gallery is currently being updated. Check back soon for photos and videos from our past events!
          </p>
        )}
      </section>

      <Separator />

      <section className="text-center bg-card p-8 rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-3 text-primary">Community Submissions</h3>
        <ImageIcon className="h-12 w-12 mx-auto text-accent mb-2" />
        <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
          Have photos or videos from our events? We&apos;d love to see them! We are working on a way for community members to share their media. Stay tuned for updates on how you can contribute to our collective memory bank.
        </p>
        <Button variant="outline" disabled>Submit Your Media (Coming Soon)</Button>
      </section>
    </div>
  );
}
