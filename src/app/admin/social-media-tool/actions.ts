"use server";

import { generateSocialMediaPost, GenerateSocialMediaPostInput, GenerateSocialMediaPostOutput } from '@/ai/flows/generate-social-media-post';
import { z } from "zod";

export interface SocialMediaPostState {
  generatedPost?: string;
  message?: string;
  error?: string;
  fields?: Record<string, string[]>; // For Zod validation errors
}

const socialMediaPostSchema = z.object({
  eventName: z.string().min(3, "Event name is too short."),
  eventDate: z.string().min(3, "Event date is required."),
  eventLocation: z.string().min(3, "Event location is required."),
  eventActivities: z.string().min(10, "Event activities description is too short."),
  contactPhoneNumber: z.string().optional(),
  professionalEmailAddress: z.string().email("Invalid email address.").optional(),
});


export async function generatePostAction(
  prevState: SocialMediaPostState | undefined,
  formData: FormData
): Promise<SocialMediaPostState> {
  
  const validatedFields = socialMediaPostSchema.safeParse({
    eventName: formData.get("eventName"),
    eventDate: formData.get("eventDate"),
    eventLocation: formData.get("eventLocation"),
    eventActivities: formData.get("eventActivities"),
    contactPhoneNumber: formData.get("contactPhoneNumber") || undefined, // Ensure undefined if empty
    professionalEmailAddress: formData.get("professionalEmailAddress") || undefined, // Ensure undefined if empty
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      fields: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const input: GenerateSocialMediaPostInput = {
    eventName: validatedFields.data.eventName,
    eventDate: validatedFields.data.eventDate,
    eventLocation: validatedFields.data.eventLocation,
    eventActivities: validatedFields.data.eventActivities,
    // Ensure these are strings, even if optional in schema, Genkit flow expects them
    contactPhoneNumber: validatedFields.data.contactPhoneNumber || "", 
    professionalEmailAddress: validatedFields.data.professionalEmailAddress || "",
  };

  try {
    const output: GenerateSocialMediaPostOutput = await generateSocialMediaPost(input);
    return { generatedPost: output.socialMediaPost, message: "Social media post generated successfully!" };
  } catch (e) {
    console.error("Error generating social media post:", e);
    return { error: "Failed to generate social media post. Please try again." };
  }
}
