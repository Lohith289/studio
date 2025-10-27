'use client';

import { generateStartingLocations } from "@/ai/flows/generate-starting-locations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";
import { useState } from "react";

export function StartingLocations() {
  const [locations, setLocations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateStartingLocations();
      setLocations(result);
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate suggestions. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Starting Points</CardTitle>
        <CardDescription>
          Not sure where to start? Let our AI suggest some popular starting locations on campus.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleGenerate} disabled={loading} variant="outline">
          <Sparkles className="mr-2 h-4 w-4" />
          {loading ? 'Generating...' : 'Generate Suggestions'}
        </Button>
        {locations.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold text-sm">Suggested Locations:</h4>
            <ul className="mt-2 list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {locations.map((loc, i) => <li key={i}>{loc}</li>)}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
