"use server";
import { parseVolunteerInterestStatement, VolunteerInterestInput, VolunteerInterestOutput } from '@/ai/flows/volunteer-interest-statement';
import { z } from "zod";

export interface VolunteerFormState {
  parsedData?: VolunteerInterestOutput;
  message?: string;
  error?: string;
  fields?: Record<string, string[]>;
}

const volunteerInterestSchema = z.object({
  interestStatement: z.string().min(10, "Interest statement is too short."),
});

export async function submitVolunteerInterest(
  prevState: VolunteerFormState | undefined,
  formData: FormData
): Promise<VolunteerFormState> {
  const validatedFields = volunteerInterestSchema.safeParse({
    interestStatement: formData.get("interestStatement"),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      fields: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const input: VolunteerInterestInput = {
    interestStatement: validatedFields.data.interestStatement,
  };

  try {
    const output = await parseVolunteerInterestStatement(input);
    // In a real application, you would save this data to a database
    console.log("Volunteer interest processed:", output);
    return { 
      parsedData: output, 
      message: "Thank you for your interest! We've pre-filled some fields based on your statement. Please review and complete the form." 
    };
  } catch (e) {
    console.error("Error parsing volunteer interest:", e);
    return { error: "There was an error processing your interest statement. Please try again or fill the form manually." };
  }
}

// This action would be called by the second step of the form (the detailed one)
// For now, it's a placeholder.
export async function submitFullVolunteerApplication(formData: VolunteerInterestOutput) {
  console.log("Full volunteer application submitted:", formData);
  // Simulate saving to DB
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true, message: "Your volunteer application has been submitted successfully! We'll be in touch soon." };
}
