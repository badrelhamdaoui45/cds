import ContactForm from '@/components/forms/ContactForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, MessageSquare } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Contact The Bike Brothers</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Connect with Us: We&apos;re Here to Help! Whether you have a question about an event, volunteering, or just want to say hello, we&apos;d love to hear from you.
        </p>
      </section>

      <Separator />

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <MessageSquare className="h-7 w-7 text-primary" />
              Send Us a Message
            </CardTitle>
            <CardDescription>
              Fill out the form below and we&apos;ll get back to you as soon as possible.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-primary">Direct Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium">Phone:</p>
                  <a href="tel:0686833899" className="text-muted-foreground hover:text-primary">06 86 83 38 99</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium">Email:</p>
                  <a href="mailto:contact@thebikebrothers49.com" className="text-muted-foreground hover:text-primary">contact@thebikebrothers49.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent mt-1" />
                <div>
                  <p className="font-medium">Mailing Address:</p>
                  <p className="text-muted-foreground">32 RUE DES DEPORTES, 49430 Durtal, France</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-primary">Event Location</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium mb-1">Primary Event Venue:</p>
              <p className="text-muted-foreground">Hippodrome de la Carrière, Les Rairies, Durtal</p>
              <div className="mt-3 h-48 bg-muted rounded-md flex items-center justify-center">
                <MapPin className="h-12 w-12 text-gray-400" />
                <p className="ml-2 text-gray-500">(Embedded Map Placeholder)</p>
              </div>
               <p className="text-xs text-muted-foreground mt-2">Note: Always check specific event details for confirmed locations.</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-primary">Follow Us</CardTitle>
            </CardHeader>
            <CardContent className="flex space-x-4">
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-accent/10">
                <Facebook className="h-7 w-7" />
              </Link>
              <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-accent/10">
                <Instagram className="h-7 w-7" />
              </Link>
              <Link href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-accent/10">
                <Youtube className="h-7 w-7" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
