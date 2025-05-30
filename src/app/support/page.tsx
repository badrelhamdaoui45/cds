import VolunteerInterestForm from '@/components/forms/VolunteerInterestForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Handshake, Users, Heart, DollarSign, Building } from 'lucide-react';

export default function SupportPage() {
  const volunteerRoles = [
    { name: "Event Setup & Teardown", description: "Help prepare the venue before and clean up after events." },
    { name: "Registration & Welcome", description: "Greet attendees, manage sign-ins, and provide information." },
    { name: "Safety & Marshalling", description: "Ensure events run smoothly and safely for all participants." },
    { name: "Entertainment Coordination", description: "Assist with managing performers, games, and activities." },
    { name: "Administrative Support", description: "Help with planning, communication, and other behind-the-scenes tasks." },
    { name: "Media & Photography", description: "Capture moments during events to share with the community." },
  ];

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Support The Bike Brothers</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Powering Our Passion: How You Can Contribute to The Bike Brothers Community. Your support, in any form, is vital to our success.
        </p>
      </section>

      <Separator />

      <section id="volunteer">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Users className="h-7 w-7 text-primary" />
              Volunteer With Us
            </CardTitle>
            <CardDescription>
              Our events are powered by passionate volunteers. Join our team and make a real difference!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg">
              We offer a variety of volunteer roles to match different skills and interests. Whether you can spare a few hours or want to be deeply involved, your contribution is invaluable.
            </p>
            <h3 className="text-xl font-semibold">Potential Volunteer Roles:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {volunteerRoles.map(role => (
                <div key={role.name} className="p-4 bg-secondary/50 rounded-lg">
                  <h4 className="font-semibold text-primary">{role.name}</h4>
                  <p className="text-sm text-muted-foreground">{role.description}</p>
                </div>
              ))}
            </div>
            <Separator className="my-6"/>
            <div>
                <h3 className="text-xl font-semibold mb-2">Interested in Volunteering?</h3>
                <p className="text-muted-foreground mb-4">
                Share your interest below! Our AI assistant will help pre-fill some information based on your statement, making the application process quicker.
                </p>
                <VolunteerInterestForm />
            </div>
          </CardContent>
        </Card>
      </section>
      
      <Separator />

      <section id="donate">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Heart className="h-7 w-7 text-primary" />
              Make a Donation
            </CardTitle>
            <CardDescription>
              Your financial contributions directly support our events, community activities, and operational costs.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg">
              As a non-profit organization, we rely on the generosity of individuals and businesses to keep our wheels turning. Every donation, big or small, helps us create memorable experiences for the Durtal community.
            </p>
            <div className="bg-secondary/50 p-6 rounded-lg">
              <h4 className="font-semibold text-xl mb-2 flex items-center gap-2"><DollarSign className="h-6 w-6 text-accent" /> How to Contribute Financially:</h4>
              <p className="text-muted-foreground mb-2">
                We are currently setting up our online donation platform. In the meantime, if you wish to make a donation, please contact us directly:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li><strong>Email:</strong> <a href="mailto:contact@thebikebrothers49.com" className="text-primary hover:underline">contact@thebikebrothers49.com</a> (Subject: Donation Inquiry)</li>
                <li><strong>Phone:</strong> <a href="tel:0686833899" className="text-primary hover:underline">06 86 83 38 99</a></li>
              </ul>
              <p className="mt-3 text-sm">Thank you for considering a donation to The Bike Brothers!</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator />
      
      <section id="membership-sponsorship">
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Handshake className="h-6 w-6 text-primary" />
                Membership (Coming Soon)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We are exploring options for a formal membership program. Becoming a member might offer exclusive benefits and a deeper connection to the association. Stay tuned for updates!
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Building className="h-6 w-6 text-primary" />
                Partnerships & Sponsorships
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We welcome collaborations with local businesses and organizations. If you&apos;re interested in sponsoring an event or partnering with The Bike Brothers, please reach out to discuss opportunities.
              </p>
              <p className="mt-2 text-sm">
                Contact us at <a href="mailto:contact@thebikebrothers49.com" className="text-primary hover:underline">contact@thebikebrothers49.com</a> with the subject "Sponsorship Inquiry".
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
