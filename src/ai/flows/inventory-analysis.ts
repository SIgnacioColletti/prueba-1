// src/ai/flows/inventory-analysis.ts
'use server';
/**
 * @fileOverview A flow for analyzing inventory and forecasting stock needs.
 *
 * - analyzeInventory - A function that takes in current sales data and provides suggestions for optimal reorder quantities.
 * - InventoryAnalysisInput - The input type for the analyzeInventory function.
 * - InventoryAnalysisOutput - The return type for the analyzeInventory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InventoryAnalysisInputSchema = z.object({
  salesData: z
    .string()
    .describe(
      'Historical sales data, including item names, quantities sold, and dates.  Format: CSV with headers Item,Quantity,Date'
    ),
  seasonality: z
    .string()
    .describe(
      'Information about seasonality, including which products are more popular at certain times of the year.  Format: Item:Description'
    ),
  trends: z
    .string()
    .describe(
      'Information about current sales trends and any new products that are gaining popularity. Format: Item:Description'
    ),
});
export type InventoryAnalysisInput = z.infer<typeof InventoryAnalysisInputSchema>;

const InventoryAnalysisOutputSchema = z.object({
  reorderSuggestions: z
    .string()
    .describe(
      'Suggestions for optimal reorder quantities for each item, based on the sales data, seasonality, and trends. Format: Item:Quantity'
    ),
  forecastExplanation: z
    .string()
    .describe(
      'An explanation of the factors that influenced the reorder suggestions, including sales data, seasonality, and trends.'
    ),
});
export type InventoryAnalysisOutput = z.infer<typeof InventoryAnalysisOutputSchema>;

export async function analyzeInventory(input: InventoryAnalysisInput): Promise<InventoryAnalysisOutput> {
  return analyzeInventoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'inventoryAnalysisPrompt',
  input: {schema: InventoryAnalysisInputSchema},
  output: {schema: InventoryAnalysisOutputSchema},
  prompt: `You are an expert inventory analyst.

  Based on the following sales data, seasonality, and trends, provide suggestions for optimal reorder quantities for each item.

  Sales Data:
  {{salesData}}

  Seasonality:
  {{seasonality}}

  Trends:
  {{trends}}

  Reorder Suggestions:
  {{reorderSuggestions}}

  Forecast Explanation:
  {{forecastExplanation}}`,
});

const analyzeInventoryFlow = ai.defineFlow(
  {
    name: 'analyzeInventoryFlow',
    inputSchema: InventoryAnalysisInputSchema,
    outputSchema: InventoryAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
