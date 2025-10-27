'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Plus, Pencil } from "lucide-react";
import { ProjectIdeaDialog } from "./project-idea-dialog";

export type ProjectIdea = {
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
    const [editingIdea, setEditingIdea] = useState<ProjectIdea | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { toast } = useToast();
    
    const handleSaveIdea = (ideaData: Omit<ProjectIdea, 'id'>) => {
        if (editingIdea) {
            // Edit existing idea
            setIdeas(ideas.map(i => i.id === editingIdea.id ? { ...editingIdea, ...ideaData } : i));
            toast({ title: "Project Idea Updated", description: `"${ideaData.title}" has been updated.` });
        } else {
            // Add new idea
            const newProject: ProjectIdea = {
                id: ideas.length > 0 ? Math.max(...ideas.map(i => i.id)) + 1 : 1,
                ...ideaData
            };
            setIdeas([newProject, ...ideas]);
            toast({ title: "Idea Posted!", description: "Your project idea has been shared with the community." });
        }
        setIsDialogOpen(false);
        setEditingIdea(null);
    };

    const handleAddNew = () => {
        setEditingIdea(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (idea: ProjectIdea) => {
        setEditingIdea(idea);
        setIsDialogOpen(true);
    };

    return (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Have a Project Idea?</CardTitle>
                        <CardDescription>
                            Share it with the community and find collaborators.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleAddNew} className="w-full">
                            <Plus className="mr-2 h-4 w-4" />
                            Post Your Idea
                        </Button>
                    </CardContent>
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
                            <CardFooter className="flex justify-end">
                                <Button variant="outline" size="sm" onClick={() => handleEdit(idea)}>
                                    <Pencil className="mr-2 h-4 w-4" /> Edit
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
            <ProjectIdeaDialog
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSave={handleSaveIdea}
                projectIdea={editingIdea}
            />
        </div>
    );
}
