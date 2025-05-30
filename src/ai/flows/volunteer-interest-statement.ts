'use server';

/**
 * @fileOverview Parses a volunteer's free-form interest statement to pre-populate a volunteer form.
 *
 * - parseVolunteerInterestStatement - A function that handles the parsing of the interest statement.
 * - VolunteerInterestInput - The input type for the parseVolunteerInterestStatement function.
 * - VolunteerInterestOutput - The return type for the parseVolunteerInterestStatement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VolunteerInterestInputSchema = z.object({
  interestStatement: z
    .string()
    .describe('A free-form statement of interest from a potential volunteer.'),
});
export type VolunteerInterestInput = z.infer<typeof VolunteerInterestInputSchema>;

const VolunteerInterestOutputSchema = z.object({
  name: z.string().describe('The name of the volunteer.'),
  email: z.string().email().describe('The email address of the volunteer.'),
  phone: z.string().describe('The phone number of the volunteer.'),
  areasOfInterest: z
    .array(z.string())
    .describe('The areas of interest for the volunteer (e.g., event setup, registration, safety).'),
  skills: z
    .array(z.string())
    .describe('A list of skills the volunteer possesses that may be relevant.'),
});
export type VolunteerInterestOutput = z.infer<typeof VolunteerInterestOutputSchema>;

export async function parseVolunteerInterestStatement(input: VolunteerInterestInput): Promise<VolunteerInterestOutput> {
  return volunteerInterestStatementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'volunteerInterestStatementPrompt',
  input: {schema: VolunteerInterestInputSchema},
  output: {schema: VolunteerInterestOutputSchema},
  prompt: `You are an AI assistant that parses free-form text from potential volunteers and extracts structured information to pre-populate a volunteer form.

  Analyze the following interest statement and extract the volunteer's name, email address, phone number, areas of interest, and skills.

  Interest Statement: {{{interestStatement}}}

  Areas of interest should be chosen from these options: event setup, registration, safety, entertainment coordination, administrative support.

  Output the information in JSON format.  If a field cannot be determined, leave it blank.
  `,
});

const volunteerInterestStatementFlow = ai.defineFlow(
  {
    name: 'volunteerInterestStatementFlow',
    inputSchema: VolunteerInterestInputSchema,
    outputSchema: VolunteerInterestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
