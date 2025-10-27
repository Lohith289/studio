'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Plus } from "lucide-react";

type ProjectIdea = {
    id: number;
    title: string;
    description: string;
    skills: string;
};

const sampleIdeas: ProjectIdea[] = [
    {
        id: 1,
        title: "Campus Sustainability App",
        description: "An app to track recycling, energy consumption, and promote sustainable habits on campus.",
        skills: "React Native, Firebase, Python"
    },
    {
        id: 2,
        title: "AI-Powered Tutor Bot",
        description: "A chatbot that provides students with instant help for common subjects like Math and Physics.",
        skills: "Genkit, Next.js, Vercel AI SDK"
    },
    {
        id: 3,
        title: "Smart Lost & Found",
        description: "A system using Bluetooth trackers and a web app to help students find lost items.",
        skills: "Next.js, Bluetooth API, Firestore"
    }
]

export function ProjectIdeasSection() {
    const [ideas, setIdeas] = useState<ProjectIdea[]>(sampleIdeas);
    const [newIdea, setNewIdea] = useState({ title: '', description: '', skills: '' });
    const [submitting, setSubmitting] = useState(false);
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newIdea.title.trim() || !newIdea.description.trim()) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Please fill out the title and description.",
            });
            return;
        }

        setSubmitting(true);
        setTimeout(() => { // Simulate network request
            const newProject: ProjectIdea = {
                id: ideas.length + 1,
                ...newIdea
            };
            setIdeas(prev => [newProject, ...prev]);
            setNewIdea({ title: '', description: '', skills: '' });
            setSubmitting(false);
            toast({
                title: "Idea Posted!",
                description: "Your project idea has been shared with the community.",
            });
        }, 500);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setNewIdea(prev => ({ ...prev, [id]: value }));
    };

    return (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Post a Project Idea</CardTitle>
                        <CardDescription>
                            Share your idea and find collaborators.
                        </CardDescription>
                    </CardHeader>
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Project Title</Label>
                                <Input id="title" placeholder="e.g., Campus Event Finder" value={newIdea.title} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea id="description" placeholder="Describe your project idea in detail..." value={newIdea.description} onChange={handleInputChange} rows={5} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="skills">Skills Needed (comma-separated)</Label>
                                <Input id="skills" placeholder="e.g., React, Python, UI/UX Design" value={newIdea.skills} onChange={handleInputChange} />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" disabled={submitting} className="w-full">
                                <Plus className="mr-2 h-4 w-4" />
                                {submitting ? 'Posting...' : 'Post Idea'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
                 {ideas.length === 0 ? (
                    <Card className="flex flex-col items-center justify-center text-center py-16">
                        <CardContent>
                            <Lightbulb className="h-16 w-16 text-muted-foreground mb-4" />
                            <h3 className="text-xl font-semibold">No Ideas Yet</h3>
                            <p className="text-muted-foreground">Be the first one to post a project idea!</p>
                        </CardContent>
                    </Card>
                ) : (
                    ideas.map(idea => (
                        <Card key={idea.id}>
                            <CardHeader>
                                <CardTitle>{idea.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground mb-4">{idea.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {idea.skills.split(',').map(skill => skill.trim() && (
                                        <Badge key={skill} variant="secondary">{skill.trim()}</Badge>
                                    ))}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button variant="outline">View Details</Button>
                            </CardFooter>
                        </Card>
                    </Card>
                    ))
                )}
            </div>
        </div>
    );
}
