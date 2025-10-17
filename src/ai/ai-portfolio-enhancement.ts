'use server';

/**
 * @fileOverview AI-Powered Portfolio Enhancement Tool.
 *
 * This tool analyzes portfolio content and layout, suggesting improvements based on
 * current trends and best practices to ensure the portfolio remains cutting-edge
 * and effectively highlights the user's qualifications.
 *
 * - enhancePortfolio - A function that enhances the portfolio.
 * - EnhancePortfolioInput - The input type for the enhancePortfolio function.
 * - EnhancePortfolioOutput - The return type for the enhancePortfolio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhancePortfolioInputSchema = z.object({
  portfolioContent: z
    .string()
    .describe('The current content of the portfolio, including text and descriptions.'),
  portfolioLayout: z
    .string()
    .describe('A description of the portfolio layout and design.'),
});
export type EnhancePortfolioInput = z.infer<typeof EnhancePortfolioInputSchema>;

const EnhancePortfolioOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'Specific suggestions for improving the portfolio content and layout based on current trends and best practices.'
    ),
});
export type EnhancePortfolioOutput = z.infer<typeof EnhancePortfolioOutputSchema>;

export async function enhancePortfolio(input: EnhancePortfolioInput): Promise<EnhancePortfolioOutput> {
  return enhancePortfolioFlow(input);
}

const enhancePortfolioPrompt = ai.definePrompt({
  name: 'enhancePortfolioPrompt',
  input: {schema: EnhancePortfolioInputSchema},
  output: {schema: EnhancePortfolioOutputSchema},
  prompt: `You are a professional portfolio consultant. Analyze the following portfolio content and layout, and suggest improvements based on current trends and best practices. The goal is to ensure the portfolio remains cutting-edge and effectively highlights the user's qualifications.

Portfolio Content: {{{portfolioContent}}}
Portfolio Layout: {{{portfolioLayout}}}

Provide specific, actionable suggestions.`,
});

const enhancePortfolioFlow = ai.defineFlow(
  {
    name: 'enhancePortfolioFlow',
    inputSchema: EnhancePortfolioInputSchema,
    outputSchema: EnhancePortfolioOutputSchema,
  },
  async input => {
    const {output} = await enhancePortfolioPrompt(input);
    return output!;
  }
);
