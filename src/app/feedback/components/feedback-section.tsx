
'use client';

import { summarizeSuggestions } from "@/ai/flows/ai-suggestion-summarization";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";
import { useState } from "react";

const sampleSuggestions = [
  "The navigation menu is a bit confusing on mobile.",
  "It would be great if there was a dark mode.",
  "The search bar could be more prominent on the homepage.",
  "Page loading feels a bit slow on the resources page.",
  "Can you add a calendar view for events?",
];

export function FeedbackSection() {
  const [suggestions, setSuggestions] = useState<string[]>(sampleSuggestions);
  const [newSuggestion, setNewSuggestion] = useState('');
  const [summary, setSummary] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [summarizing, setSummarizing] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSuggestion.trim()) return;

    setSubmitting(true);
    
    const recipient = 'feedback@universe.com';
    const subject = 'New Website Feedback';
    const body = `A user has submitted the following feedback for the website:\n\n"${newSuggestion.trim()}"`;
    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open user's default email client
    window.location.href = mailtoLink;

    // We can add the suggestion to our list optimistically
    setSuggestions(prev => [...prev, newSuggestion.trim()]);
    setNewSuggestion('');
    
    toast({
        title: "Feedback Ready to Send",
        description: "Your email client has been opened to send your feedback.",
    });

    setSubmitting(false);
  };

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const result = await summarizeSuggestions({ suggestions });
      setSummary(result.summary);
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate summary. Please try again.",
      });
    } finally {
      setSummarizing(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Submit Your Feedback</CardTitle>
            <CardDescription>
              Have an idea to improve the website? Let us know!
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent>
              <div className="grid w-full items-center gap-4">
                <div className="flex flex-col space-y-1.5">
                  <Label htmlFor="suggestion">Your Suggestion</Label>
                  <Textarea 
                    id="suggestion" 
                    placeholder="e.g., The homepage could be more personalized..."
                    value={newSuggestion}
                    onChange={(e) => setNewSuggestion(e.target.value)}
                    rows={4}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={submitting || !newSuggestion.trim()}>
                {submitting ? 'Preparing...' : 'Submit Suggestion'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Community Feedback</CardTitle>
            <CardDescription>
              Here's what other users are suggesting.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 list-disc list-inside text-sm h-48 overflow-y-auto pr-2">
              {suggestions.map((s, i) => <li key={i} className="text-muted-foreground">{s}</li>)}
            </ul>
            <Button onClick={handleSummarize} disabled={summarizing} className="mt-4" variant="outline">
              <Sparkles className="mr-2 h-4 w-4" />
              {summarizing ? 'Summarizing...' : 'Summarize with AI'}
            </Button>
            {summary && (
              <div className="mt-4 p-4 bg-muted/50 rounded-lg border">
                <h4 className="font-semibold text-sm">AI Summary</h4>
                <p className="text-sm text-muted-foreground mt-1 whitespace-pre-wrap">
                  {summary}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
