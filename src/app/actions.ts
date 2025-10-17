"use server";

import { contactSchema, ContactFormData } from "@/lib/schemas";


export async function submitContactForm(data: ContactFormData) {
  const validatedFields = contactSchema.safeParse(data);

  if (!validatedFields.success) {
    return { success: false, message: 'Invalid form data.' };
  }

  // Here you would typically send an email
  console.log("Form data submitted:", validatedFields.data);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true, message: "Your message has been sent successfully!" };
}

export async function getAISuggestions(text: string): Promise<{error: string | null; suggestions: string[]}> {
  // Simulate AI processing time
  await new Promise(resolve => setTimeout(resolve, 1500));

  if (!text || text.trim().length < 10) {
    return {
      error: "Please enter a meaningful text (at least 10 characters) to get suggestions.",
      suggestions: [],
    };
  }

  // Return mock suggestions
  return {
    error: null,
    suggestions: [
      "Consider using stronger action verbs to start your bullet points.",
      "Quantify your achievements. Instead of 'Managed a project', try 'Managed a 3-month project with a team of 5, delivering 15% ahead of schedule'.",
      "Ensure consistent formatting and tone throughout the document.",
      "Break down long paragraphs into smaller, more digestible chunks or bullet points for better readability.",
      "Check for any grammatical errors or typos. A fresh pair of eyes or a grammar tool can be helpful."
    ],
  };
}
