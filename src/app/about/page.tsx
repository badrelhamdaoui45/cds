import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Users, ShieldCheck, Target, CalendarHeart } from 'lucide-react';

export default function AboutPage() {
  const teamMembers = [
    { name: 'Jean Dupont', role: 'President & Lead Organizer', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'man portrait' },
    { name: 'Marie Leclerc', role: 'Volunteer Coordinator', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'woman portrait' },
    { name: 'Pierre Martin', role: 'Logistics & Safety Officer', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'person smiling' },
  ];

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">About The Bike Brothers</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Our Passion, Our Community, Our Story: The Volunteers Behind The Bike Brothers.
        </p>
      </section>

      <Separator />

      <section>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-primary">
              <Target className="h-7 w-7" />
              Our Mission & Values
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-lg">
            <p>
              Our core purpose is to foster community spirit, celebrate vehicle culture, and organize engaging, family-friendly events for all ages in Durtal and beyond. We are driven by passion and run entirely by dedicated volunteers.
            </p>
            <div>
              <h3 className="font-semibold text-xl mb-2">Core Values:</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><span className="font-medium text-foreground">Community Engagement:</span> Building strong local connections.</li>
                <li><span className="font-medium text-foreground">Passion for Vehicles:</span> Celebrating motorcycles, cars, and trucks.</li>
                <li><span className="font-medium text-foreground">Safety:</span> Ensuring secure and enjoyable events for all.</li>
                <li><span className="font-medium text-foreground">Inclusivity:</span> Welcoming everyone to our gatherings.</li>
                <li><span className="font-medium text-foreground">Volunteerism:</span> Recognizing the vital role of our volunteers.</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>
      
      <Separator />

      <section>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-primary">
              <CalendarHeart className="h-7 w-7" />
              Our History
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-lg">
            <p>
              Association THE BIKE BROTHERS was officially founded on <span className="font-semibold">January 19, 2010</span>. Since then, we have grown from a small group of enthusiasts into a cornerstone of the Durtal community, known for our vibrant and well-organized events.
            </p>
            <p className="text-muted-foreground">
              Our journey has been marked by several key gatherings that have shaped our identity and strengthened our bond with the community:
            </p>
            <div className="relative pl-6 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-primary/30">
              {[
                { year: "2010", event: "Inaugural Gathering", description: "Our first official event, laying the foundation for future success." },
                { year: "2011", event: "Second Annual Meet", description: "Building momentum and expanding our reach." },
                { year: "2014", event: "Community Bike Fest", description: "A landmark event that significantly grew our attendance and local impact." },
                { year: "2017", event: "The 8th Gathering", description: "A large-scale celebration with diverse attractions, solidifying our reputation." },
              ].map((milestone, index) => (
                <div key={index} className="relative mb-6 pl-8 before:absolute before:left-[-10.5px] before:top-1 before:size-5 before:rounded-full before:bg-primary before:border-4 before:border-background">
                  <h4 className="font-semibold text-xl text-primary">{milestone.year} - {milestone.event}</h4>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              ))}
            </div>
            <p>
              Each event has been a testament to the dedication of our volunteers and the enthusiastic support of our community. We look forward to creating many more memorable moments together!
            </p>
          </CardContent>
        </Card>
      </section>

      <Separator />
      
      <section>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-primary">
              <Users className="h-7 w-7" />
              Our Team: Driven by Volunteers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg">
              THE BIKE BROTHERS is proud to be an organization run <span className="font-semibold">entirely by dedicated volunteers</span>. Our team members pour their hearts and time into planning, organizing, and executing every aspect of our events. Their passion is the driving force behind our success.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {teamMembers.map((member) => (
                <div key={member.name} className="bg-secondary/50 p-4 rounded-lg text-center shadow-sm">
                  <Image 
                    src={member.avatar} 
                    alt={member.name} 
                    width={100} 
                    height={100} 
                    className="rounded-full mx-auto mb-2 border-2 border-primary"
                    data-ai-hint={member.dataAiHint}
                  />
                  <h4 className="font-semibold text-lg">{member.name}</h4>
                  <p className="text-sm text-primary">{member.role}</p>
                </div>
              ))}
            </div>
            <p className="text-lg mt-4 text-muted-foreground">
              We are always looking for more passionate individuals to join our team. If you&apos;re interested in contributing your skills and time, please visit our <a href="/support" className="text-primary hover:underline">Support Us page</a>.
            </p>
          </CardContent>
        </Card>
      </section>

      <Separator />

      <section>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-primary">
              <ShieldCheck className="h-7 w-7" />
              Legal Status & Transparency
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-lg">
            <p>
              Association THE BIKE BROTHERS is an <span className="font-semibold">&quot;Association déclarée&quot;</span> (a registered non-profit organization in France).
            </p>
            <p>
              Our official registration number (SIREN) is: <span className="font-semibold text-primary">752 479 907</span>.
            </p>
            <p className="text-muted-foreground">
              We are committed to transparency and upholding our responsibilities as a registered non-profit. Our operations are guided by our mission to serve the community.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
