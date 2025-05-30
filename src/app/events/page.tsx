import { getUpcomingEvents, getPastEvents } from '@/lib/eventsData';
import EventCard from '@/components/EventCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from '@/components/ui/separator';
import { CalendarClock, History } from 'lucide-react';

export default function EventsPage() {
  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Our Events</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Experience the Thrill: Explore Our Past, Present, and Future Gatherings!
        </p>
      </section>

      <Separator />

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-1/2 mx-auto mb-8">
          <TabsTrigger value="upcoming" className="flex items-center gap-2">
            <CalendarClock className="h-5 w-5" /> Upcoming Events
          </TabsTrigger>
          <TabsTrigger value="past" className="flex items-center gap-2">
            <History className="h-5 w-5" /> Past Events
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          <section>
            <h2 className="text-3xl font-semibold mb-6 text-center">Upcoming Gatherings</h2>
            {upcomingEvents.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground text-lg">No upcoming events scheduled at the moment. Check back soon!</p>
            )}
          </section>
        </TabsContent>

        <TabsContent value="past">
          <section>
            <h2 className="text-3xl font-semibold mb-6 text-center">Past Event Highlights</h2>
            {pastEvents.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground text-lg">Our event archive is growing. Explore past moments soon!</p>
            )}
          </section>
        </TabsContent>
      </Tabs>

      <Separator />

      <section className="text-center bg-card p-8 rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-3 text-primary">What to Expect at Our Events</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Our events are designed to be fun, inclusive, and safe for everyone. Whether you&apos;re a hardcore enthusiast or just curious, you&apos;ll find a welcoming atmosphere. Expect a variety of vehicles, exciting activities like biker games and medieval shows (depending on the event), music, food, and a strong sense of community. We prioritize safety and clear communication. For specific event details, always check the individual event page.
        </p>
      </section>
    </div>
  );
}
