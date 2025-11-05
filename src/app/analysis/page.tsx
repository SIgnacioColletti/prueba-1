'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { AppHeader } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  analyzeInventory,
  type InventoryAnalysisOutput,
} from '@/ai/flows/inventory-analysis';
import { Loader2, BrainCircuit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  salesData: z.string().min(10, 'Please provide more detailed sales data.'),
  seasonality: z
    .string()
    .min(10, 'Please provide more detailed seasonality information.'),
  trends: z.string().min(10, 'Please provide more detailed trend information.'),
});

const exampleSalesData = `Item,Quantity,Date
Wireless Headphones,10,2023-10-01
Smartwatch,5,2023-10-02
Wireless Headphones,8,2023-10-03`;

const exampleSeasonality = `Wireless Headphones:Sales increase during holiday season (Nov-Dec).
Smartwatch:Popular during New Year's fitness resolutions (Jan-Feb).`;

const exampleTrends = `Smartwatch:New model just released, seeing increased interest.
Mechanical Keyboard:Gaining popularity with remote workers.`;

export default function AnalysisPage() {
  const [analysisResult, setAnalysisResult] =
    useState<InventoryAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      salesData: exampleSalesData,
      seasonality: exampleSeasonality,
      trends: exampleTrends,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await analyzeInventory(values);
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not generate inventory analysis. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-1 flex-col">
      <AppHeader title="Inventory Analysis" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Forecast Future Stock</CardTitle>
              <CardDescription>
                Use AI to analyze your data and suggest reorder quantities.
                Provide your sales data, seasonality, and trend information
                below.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="salesData"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sales Data (CSV)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., Item,Quantity,Date..."
                            className="min-h-[120px] font-mono text-xs"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="seasonality"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Seasonality</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., Item:Description..."
                            className="min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="trends"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Market Trends</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., Item:Description..."
                            className="min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading}>
                    {isLoading && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Analyze Inventory
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
              <CardDescription>
                Optimal reorder suggestions and the reasoning behind them.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              {isLoading && (
                <div className="flex h-full min-h-[400px] items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              )}
              {analysisResult && !isLoading && (
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 font-semibold">Reorder Suggestions</h3>
                    <pre className="whitespace-pre-wrap rounded-md bg-muted p-4 font-mono text-xs">
                      {analysisResult.reorderSuggestions}
                    </pre>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">
                      Forecast Explanation
                    </h3>
                    <p className="leading-relaxed text-muted-foreground">
                      {analysisResult.forecastExplanation}
                    </p>
                  </div>
                </div>
              )}
              {!analysisResult && !isLoading && (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-md border border-dashed text-center text-muted-foreground">
                  <BrainCircuit className="h-12 w-12" />
                  <p className="mt-4">Your analysis results will appear here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
