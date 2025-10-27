'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a list of suggested starting locations on campus.
 *
 * The flow takes no input and returns a list of starting location suggestions for first-time users.
 * - generateStartingLocations - A function that calls the generateStartingLocationsFlow.
 * - StartingLocationsOutput - The output type for the flow, a list of strings.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StartingLocationsOutputSchema = z.array(z.string().describe('Suggested starting location on campus'));
export type StartingLocationsOutput = z.infer<typeof StartingLocationsOutputSchema>;

export async function generateStartingLocations(): Promise<StartingLocationsOutput> {
  return generateStartingLocationsFlow();
}

const startingLocationsPrompt = ai.definePrompt({
  name: 'startingLocationsPrompt',
  output: {schema: StartingLocationsOutputSchema},
  prompt: `You are an AI assistant designed to help first-time users navigate a college campus.

  Generate a list of popular and easy-to-find starting locations on campus. These locations should be suitable for someone who is completely new to the campus and looking for a place to start their exploration.

  The list should contain at least 5 locations.

  Example Output:
  [
    "Main Entrance",
    "Student Union",
    "Campus Bookstore",
    "Library",
    "Cafeteria"
  ]`,
});

const generateStartingLocationsFlow = ai.defineFlow(
  {
    name: 'generateStartingLocationsFlow',
    outputSchema: StartingLocationsOutputSchema,
  },
  async () => {
    const {output} = await startingLocationsPrompt({});
    return output!;
  }
);
