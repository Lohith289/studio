'use server';

/**
 * @fileOverview Summarizes user suggestions for campus improvements.
 *
 * - summarizeSuggestions - A function that summarizes the suggestions.
 * - SummarizeSuggestionsInput - The input type for the summarizeSuggestions function.
 * - SummarizeSuggestionsOutput - The return type for the summarizeSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSuggestionsInputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of suggestions to summarize.'),
});
export type SummarizeSuggestionsInput = z.infer<typeof SummarizeSuggestionsInputSchema>;

const SummarizeSuggestionsOutputSchema = z.object({
  summary: z.string().describe('A summary of the suggestions.'),
});
export type SummarizeSuggestionsOutput = z.infer<typeof SummarizeSuggestionsOutputSchema>;

export async function summarizeSuggestions(input: SummarizeSuggestionsInput): Promise<SummarizeSuggestionsOutput> {
  return summarizeSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSuggestionsPrompt',
  input: {schema: SummarizeSuggestionsInputSchema},
  output: {schema: SummarizeSuggestionsOutputSchema},
  prompt: `You are a helpful assistant that summarizes user suggestions to improve a university campus. Provide a concise summary highlighting the main themes and concerns.  The suggestions are:

  {{#each suggestions}}- {{{this}}}
  {{/each}}`,
});

const summarizeSuggestionsFlow = ai.defineFlow(
  {
    name: 'summarizeSuggestionsFlow',
    inputSchema: SummarizeSuggestionsInputSchema,
    outputSchema: SummarizeSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
