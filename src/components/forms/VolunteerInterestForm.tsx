"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { submitVolunteerInterest, submitFullVolunteerApplication, VolunteerFormState } from "@/app/support/actions";
import type { VolunteerInterestOutput } from "@/ai/flows/volunteer-interest-statement";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, User, Mail, Phone, ListChecks, CheckSquare, Send } from "lucide-react";

const initialState: VolunteerFormState = {};

const fullVolunteerFormSchema = z.object({
  name: z.string().min(2, "Name is required."),
  email: z.string().email("Invalid email address."),
  phone: z.string().optional(),
  areasOfInterest: z.array(z.string()).optional(), // Will be checkboxes or multi-select
  skills: z.array(z.string()).optional(), // Will be text input or tags
  // Add any other fields required for a full application
  availability: z.string().optional(),
  comments: z.string().optional(),
});

type FullVolunteerFormValues = z.infer<typeof fullVolunteerFormSchema>;

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full md:w-auto" disabled={pending}>
      {pending ? pendingLabel : label}
    </Button>
  );
}

export default function VolunteerInterestForm() {
  const [state, formAction] = useFormState(submitVolunteerInterest, initialState);
  const [showFullForm, setShowFullForm] = useState(false);
  const { toast } = useToast();

  const fullForm = useForm<FullVolunteerFormValues>({
    resolver: zodResolver(fullVolunteerFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      areasOfInterest: [],
      skills: [],
      availability: "",
      comments: "",
    },
  });

  useEffect(() => {
    if (state?.parsedData) {
      setShowFullForm(true);
      fullForm.reset({
        name: state.parsedData.name || "",
        email: state.parsedData.email || "",
        phone: state.parsedData.phone || "",
        areasOfInterest: state.parsedData.areasOfInterest || [],
        skills: state.parsedData.skills || [],
        availability: "",
        comments: "",
      });
    }
  }, [state, fullForm]);

  async function handleFullFormSubmit(data: FullVolunteerFormValues) {
    try {
      const result = await submitFullVolunteerApplication(data);
      toast({
        title: "Application Submitted!",
        description: result.message,
      });
      setShowFullForm(false);
      // Optionally reset the initial interest form as well or redirect
    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem submitting your application. Please try again.",
        variant: "destructive",
      });
    }
  }
  
  const availableAreasOfInterest = ["event setup", "registration", "safety", "entertainment coordination", "administrative support", "first aid", "hospitality", "clean-up crew"];
  const suggestedSkills = ["communication", "organization", "technical support", "first aid certified", "public speaking", "heavy lifting"];


  if (showFullForm && state?.parsedData) {
    return (
      <div>
        {state.message && (
          <Alert variant="default" className="mb-6 bg-green-50 border-green-300 text-green-700">
            <Sparkles className="h-5 w-5 text-green-600" />
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        )}
        <h3 className="text-xl font-semibold mb-4">Complete Your Volunteer Application</h3>
        <Form {...fullForm}>
          <form onSubmit={fullForm.handleSubmit(handleFullFormSubmit)} className="space-y-6">
            <FormField
              control={fullForm.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center"><User className="mr-2 h-4 w-4 text-primary"/>Full Name</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={fullForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center"><Mail className="mr-2 h-4 w-4 text-primary"/>Email</FormLabel>
                  <FormControl><Input type="email" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={fullForm.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center"><Phone className="mr-2 h-4 w-4 text-primary"/>Phone (Optional)</FormLabel>
                  <FormControl><Input type="tel" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={fullForm.control}
              name="areasOfInterest"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center"><ListChecks className="mr-2 h-4 w-4 text-primary"/>Areas of Interest</FormLabel>
                  <FormDescription>Select areas you're interested in helping with.</FormDescription>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                    {availableAreasOfInterest.map((area) => (
                      <FormField
                        key={area}
                        control={fullForm.control}
                        name="areasOfInterest"
                        render={({ field }) => {
                          return (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Input
                                  type="checkbox"
                                  className="h-4 w-4 accent-primary"
                                  checked={field.value?.includes(area)}
                                  onChange={(e) => {
                                    const set = new Set(field.value);
                                    if (e.target.checked) {
                                      set.add(area);
                                    } else {
                                      set.delete(area);
                                    }
                                    field.onChange(Array.from(set));
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal text-sm">
                                {area.charAt(0).toUpperCase() + area.slice(1)}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={fullForm.control}
              name="skills"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center"><CheckSquare className="mr-2 h-4 w-4 text-primary"/>Relevant Skills</FormLabel>
                   <FormDescription>List any skills or experience (e.g., technical, first aid). You can also select from suggestions or add your own.</FormDescription>
                  <FormControl><Textarea placeholder="e.g., Event planning, First Aid Certified, Photography..." {...field} value={Array.isArray(field.value) ? field.value.join(', ') : field.value || ""} onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))} /></FormControl>
                   <div className="flex flex-wrap gap-2 pt-2">
                    {suggestedSkills.map(skill => (
                      <Button 
                        key={skill}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const currentSkills = new Set(field.value || []);
                          if (currentSkills.has(skill)) currentSkills.delete(skill);
                          else currentSkills.add(skill);
                          field.onChange(Array.from(currentSkills));
                        }}
                        className={field.value?.includes(skill) ? "bg-accent text-accent-foreground" : ""}
                        >
                        {skill}
                      </Button>
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={fullForm.control}
              name="availability"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Availability (Optional)</FormLabel>
                  <FormControl><Input placeholder="e.g., Weekends, Specific dates" {...field} /></FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={fullForm.control}
              name="comments"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Comments (Optional)</FormLabel>
                  <FormControl><Textarea placeholder="Anything else you'd like to share?" {...field} /></FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full md:w-auto" disabled={fullForm.formState.isSubmitting}>
              {fullForm.formState.isSubmitting ? "Submitting..." : <>Submit Full Application <Send className="ml-2 h-4 w-4" /></>}
            </Button>
          </form>
        </Form>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <FormItem>
        <FormLabel htmlFor="interestStatement" className="text-lg">Tell Us About Your Interest</FormLabel>
        <FormControl>
          <Textarea
            id="interestStatement"
            name="interestStatement"
            placeholder="Example: Hi, I'm John Doe. I'd love to volunteer for event setup and registration. I'm good with people and have experience in customer service. My email is john.doe@email.com and phone is 555-1234. I'm skilled in organization."
            className="min-h-[150px]"
            required
          />
        </FormControl>
        <FormDescription className="flex items-center gap-1">
            <Sparkles className="h-4 w-4 text-accent" /> Our AI will try to pre-fill some details for you from this statement.
        </FormDescription>
        {state?.fields?.interestStatement && <FormMessage>{state.fields.interestStatement}</FormMessage>}
      </FormItem>
      
      {state?.error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      <SubmitButton label="Process Interest Statement" pendingLabel="Processing..." />
    </form>
  );
}
