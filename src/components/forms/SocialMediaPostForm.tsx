"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { generatePostAction, SocialMediaPostState } from "@/app/admin/social-media-tool/actions";
import { Sparkles, Copy, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { eventsData } from "@/lib/eventsData"; // Import mock events
import type { Event } from "@/lib/types"; // Import Event type
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


const initialState: SocialMediaPostState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (<><Sparkles className="mr-2 h-4 w-4 animate-spin" /> Generating...</>) : (<><Sparkles className="mr-2 h-4 w-4" /> Generate Post</>)}
    </Button>
  );
}

export default function SocialMediaPostForm() {
  const [state, formAction] = useFormState(generatePostAction, initialState);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const [selectedEventId, setSelectedEventId] = useState<string>("");

  // Form fields state for pre-filling
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [eventActivities, setEventActivities] = useState("");


  useEffect(() => {
    if (state?.message && !state.error) {
       toast({ title: "Success", description: state.message });
    }
    if (state?.error) {
       toast({ title: "Error", description: state.error, variant: "destructive" });
    }
  }, [state, toast]);

  const handleCopyToClipboard = () => {
    if (state?.generatedPost) {
      navigator.clipboard.writeText(state.generatedPost);
      setCopied(true);
      toast({ title: "Copied!", description: "Post content copied to clipboard." });
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  const handleEventSelect = (eventId: string) => {
    setSelectedEventId(eventId);
    const event = eventsData.find(e => e.id === eventId);
    if (event) {
      setEventName(event.name);
      setEventDate(event.displayDate); // Use displayDate for user-friendliness
      setEventLocation(event.location);
      setEventActivities(event.organizerNotes || event.description); // Prefer organizerNotes if available
    } else {
      // Clear fields if "Select an event" is chosen
      setEventName("");
      setEventDate("");
      setEventLocation("");
      setEventActivities("");
    }
  };


  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Social Media Post Generator
        </CardTitle>
        <CardDescription>
          Automatically create engaging social media posts for your events. Select an existing event or fill in the details.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="eventSelector">Select an Event (Optional)</Label>
            <Select onValueChange={handleEventSelect} value={selectedEventId}>
              <SelectTrigger id="eventSelector">
                <SelectValue placeholder="Select an event to pre-fill details" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Manually enter details</SelectItem>
                {eventsData.map((event: Event) => (
                  <SelectItem key={event.id} value={event.id}>
                    {event.name} ({event.displayDate})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        
          <div className="space-y-2">
            <Label htmlFor="eventName">Event Name</Label>
            <Input id="eventName" name="eventName" placeholder="e.g., Annual Summer Bike Fest" required value={eventName} onChange={(e) => setEventName(e.target.value)} />
            {state?.fields?.eventName && <p className="text-sm text-destructive">{state.fields.eventName}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="eventDate">Event Date</Label>
            <Input id="eventDate" name="eventDate" placeholder="e.g., July 20, 2024" required value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
             {state?.fields?.eventDate && <p className="text-sm text-destructive">{state.fields.eventDate}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="eventLocation">Event Location</Label>
            <Input id="eventLocation" name="eventLocation" placeholder="e.g., Hippodrome de la Carrière, Durtal" required value={eventLocation} onChange={(e) => setEventLocation(e.target.value)} />
            {state?.fields?.eventLocation && <p className="text-sm text-destructive">{state.fields.eventLocation}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="eventActivities">Event Activities & Highlights</Label>
            <Textarea id="eventActivities" name="eventActivities" placeholder="Describe the main activities, attractions, and what makes the event special." required className="min-h-[100px]" value={eventActivities} onChange={(e) => setEventActivities(e.target.value)} />
            {state?.fields?.eventActivities && <p className="text-sm text-destructive">{state.fields.eventActivities}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactPhoneNumber">Contact Phone (Optional)</Label>
              <Input id="contactPhoneNumber" name="contactPhoneNumber" placeholder="e.g., 06 86 83 38 99" />
              {state?.fields?.contactPhoneNumber && <p className="text-sm text-destructive">{state.fields.contactPhoneNumber}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="professionalEmailAddress">Contact Email (Optional)</Label>
              <Input id="professionalEmailAddress" name="professionalEmailAddress" type="email" placeholder="e.g., contact@thebikebrothers49.com" />
              {state?.fields?.professionalEmailAddress && <p className="text-sm text-destructive">{state.fields.professionalEmailAddress}</p>}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton />
        </CardFooter>
      </form>

      {state?.generatedPost && (
        <div className="p-6 border-t">
          <h3 className="text-lg font-semibold mb-2">Generated Post:</h3>
          <div className="bg-muted p-4 rounded-md relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 h-7 w-7"
              onClick={handleCopyToClipboard}
            >
              {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              <span className="sr-only">Copy to clipboard</span>
            </Button>
            <p className="text-sm whitespace-pre-wrap">{state.generatedPost}</p>
          </div>
        </div>
      )}
    </Card>
  );
}
