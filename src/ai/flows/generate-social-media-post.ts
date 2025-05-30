// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview A social media post generator for new events.
 *
 * - generateSocialMediaPost - A function that generates social media posts for new events.
 * - GenerateSocialMediaPostInput - The input type for the generateSocialMediaPost function.
 * - GenerateSocialMediaPostOutput - The return type for the generateSocialMediaPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSocialMediaPostInputSchema = z.object({
  eventName: z.string().describe('The name of the event.'),
  eventDate: z.string().describe('The date of the event.'),
  eventLocation: z.string().describe('The location of the event.'),
  eventActivities: z.string().describe('A description of the activities planned for the event.'),
  contactPhoneNumber: z.string().describe('The contact phone number for the event.'),
  professionalEmailAddress: z.string().describe('The professional email address for the event.'),
});
export type GenerateSocialMediaPostInput = z.infer<typeof GenerateSocialMediaPostInputSchema>;

const GenerateSocialMediaPostOutputSchema = z.object({
  socialMediaPost: z.string().describe('The generated social media post.'),
});
export type GenerateSocialMediaPostOutput = z.infer<typeof GenerateSocialMediaPostOutputSchema>;

export async function generateSocialMediaPost(input: GenerateSocialMediaPostInput): Promise<GenerateSocialMediaPostOutput> {
  return generateSocialMediaPostFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSocialMediaPostPrompt',
  input: {schema: GenerateSocialMediaPostInputSchema},
  output: {schema: GenerateSocialMediaPostOutputSchema},
  prompt: `Generate a social media post for the following event:

Event Name: {{{eventName}}}
Event Date: {{{eventDate}}}
Event Location: {{{eventLocation}}}
Event Activities: {{{eventActivities}}}
Contact Phone Number: {{{contactPhoneNumber}}}
Professional Email Address: {{{professionalEmailAddress}}}

Write a compelling and engaging social media post to attract attendees.  The tone should be enthusiastic and community-focused.
`,
});

const generateSocialMediaPostFlow = ai.defineFlow(
  {
    name: 'generateSocialMediaPostFlow',
    inputSchema: GenerateSocialMediaPostInputSchema,
    outputSchema: GenerateSocialMediaPostOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
