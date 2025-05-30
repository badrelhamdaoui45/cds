import Image from 'next/image';
import { getEventBySlug, getUpcomingEvents, getPastEvents } from '@/lib/eventsData';
import type { Event } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CalendarDays, MapPin, Users, Phone, Mail, HelpCircle, Image as ImageIcon, Video } from 'lucide-react';
import Link from 'next/link';

interface EventPageParams {
  params: { eventId: string };
}

export async function generateStaticParams() {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();
  const allEvents = [...upcoming, ...past];
  return allEvents.map((event) => ({
    eventId: event.slug,
  }));
}

export default function EventPage({ params }: EventPageParams) {
  const event = getEventBySlug(params.eventId);

  if (!event) {
    return (
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold">Event Not Found</h1>
        <p className="text-muted-foreground mt-2">Sorry, we couldn&apos;t find the event you&apos;re looking for.</p>
        <Button asChild className="mt-4">
          <Link href="/events">Back to Events</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="relative h-[40vh] md:h-[60vh] rounded-lg overflow-hidden shadow-xl group">
        {event.images && event.images.length > 0 ? (
          <Image
            src={event.images[0].url}
            alt={`Hero image for ${event.name}`}
            layout="fill"
            objectFit="cover"
            priority
            data-ai-hint={event.images[0].dataAiHint || "event banner large"}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="bg-muted h-full flex items-center justify-center">
            <ImageIcon className="w-24 h-24 text-gray-400" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col items-start justify-end p-6 md:p-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">{event.name}</h1>
          <Badge variant={event.status === 'upcoming' ? 'default' : 'secondary'} className="mt-2 text-sm md:text-base">
            {event.status === 'upcoming' ? 'Upcoming Event' : 'Past Event'}
          </Badge>
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Event Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <CalendarDays className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Date & Time</p>
                  <p className="text-muted-foreground">{event.displayDate} | {event.time}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-muted-foreground">{event.location}</p>
                  {event.address && <p className="text-xs text-muted-foreground">{event.address}</p>}
                </div>
              </div>
              <Separator />
              <p className="text-lg leading-relaxed whitespace-pre-line">{event.longDescription || event.description}</p>
              <div>
                <h3 className="font-semibold text-lg mb-2">Activities:</h3>
                <div className="flex flex-wrap gap-2">
                  {event.activities.map(activity => (
                    <Badge key={activity} variant="outline" className="text-sm">{activity}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {event.status === 'past' && (event.images || event.videos) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center gap-2"><ImageIcon className="h-6 w-6"/> Event Gallery & Media</CardTitle>
              </CardHeader>
              <CardContent>
                {event.images && event.images.length > 1 && ( // Show gallery if more than hero image
                  <>
                    <h3 className="font-semibold text-lg mb-3">Photos</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
                      {event.images.slice(1).map((image, index) => ( // Start from the second image
                        <div key={index} className="aspect-square rounded-lg overflow-hidden shadow-md relative group">
                          <Image 
                            src={image.url} 
                            alt={image.alt} 
                            layout="fill" 
                            objectFit="cover" 
                            data-ai-hint={image.dataAiHint || "event photo"}
                            className="transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {event.videos && event.videos.length > 0 && (
                  <>
                    <h3 className="font-semibold text-lg mb-3">Videos</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {event.videos.map((video, index) => (
                        <div key={index} className="aspect-video rounded-lg overflow-hidden shadow-md bg-black">
                          {/* Basic video placeholder - in real app, use an embed or video player */}
                          <div className="w-full h-full flex items-center justify-center text-white">
                            <Video className="h-12 w-12 mr-2"/> {video.title} (Video Placeholder)
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {(!event.images || event.images.length <= 1) && (!event.videos || event.videos.length === 0) && (
                  <p className="text-muted-foreground">No additional media available for this event.</p>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="md:col-span-1 space-y-6">
          {event.participationDetails && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg"><Users className="h-5 w-5 text-accent"/> How to Participate</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-line">{event.participationDetails}</p>
                {event.status === 'upcoming' && (
                  <Button className="w-full mt-4 bg-primary hover:bg-primary/80">Register / Get Tickets (Example)</Button>
                )}
              </CardContent>
            </Card>
          )}

          {(event.contactInfo?.phone || event.contactInfo?.email) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg"><HelpCircle className="h-5 w-5 text-accent"/> Event Inquiries</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {event.contactInfo.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <a href={`tel:${event.contactInfo.phone}`} className="hover:text-primary">{event.contactInfo.phone}</a>
                  </div>
                )}
                {event.contactInfo.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                     <a href={`mailto:${event.contactInfo.email}`} className="hover:text-primary">{event.contactInfo.email}</a>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
          
          <Card className="bg-secondary">
            <CardHeader>
                <CardTitle className="text-lg">Explore More</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col space-y-2">
                <Button variant="outline" asChild>
                    <Link href="/events">All Events</Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/gallery">Main Gallery</Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
