
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Plus, Pencil, UserMinus, UserPlus, Users } from "lucide-react";
import { ProjectIdeaDialog } from "./project-idea-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type ProjectMember = {
    id: number;
    name: string;
    avatar: string;
};

export type ProjectIdea = {
    id: number;
    title: string;
    description: string;
    skills: string;
    ownerId: number;
    members: ProjectMember[];
};

// Assume current user for demo purposes
const CURRENT_USER_ID = 1;

const sampleIdeas: ProjectIdea[] = [
    {
        id: 1,
        title: "Campus Sustainability App",
        description: "An app to track recycling, energy consumption, and promote sustainable habits on campus.",
        skills: "React Native, Firebase, Python",
        ownerId: 1,
        members: [
            { id: 1, name: "You", avatar: "https://picsum.photos/seed/user1/40/40" },
            { id: 2, name: "Jane Doe", avatar: "https://picsum.photos/seed/user2/40/40" },
        ]
    },
    {
        id: 2,
        title: "AI-Powered Tutor Bot",
        description: "A chatbot that provides students with instant help for common subjects like Math and Physics.",
        skills: "Genkit, Next.js, Vercel AI SDK",
        ownerId: 2,
        members: [
            { id: 2, name: "Jane Doe", avatar: "https://picsum.photos/seed/user2/40/40" },
            { id: 3, name: "John Smith", avatar: "https://picsum.photos/seed/user3/40/40" }
        ]
    },
    {
        id: 3,
        title: "Smart Lost & Found",
        description: "A system using Bluetooth trackers and a web app to help students find lost items.",
        skills: "Next.js, Bluetooth API, Firestore",
        ownerId: 1,
        members: [
             { id: 1, name: "You", avatar: "https://picsum.photos/seed/user1/40/40" },
        ]
    }
];


function ProjectIdeasClient() {
    const [ideas, setIdeas] = useState<ProjectIdea[]>(sampleIdeas);
    const [editingIdea, setEditingIdea] = useState<ProjectIdea | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { toast } = useToast();
    
    const handleSaveIdea = (ideaData: Omit<ProjectIdea, 'id' | 'ownerId' | 'members'>) => {
        if (editingIdea) {
            // Edit existing idea
            setIdeas(ideas.map(i => i.id === editingIdea.id ? { ...editingIdea, ...ideaData } : i));
            toast({ title: "Project Idea Updated", description: `"${ideaData.title}" has been updated.` });
        } else {
            // Add new idea
            const newProject: ProjectIdea = {
                id: ideas.length > 0 ? Math.max(...ideas.map(i => i.id)) + 1 : 1,
                ...ideaData,
                ownerId: CURRENT_USER_ID,
                members: [{id: CURRENT_USER_ID, name: "You", avatar: "https://picsum.photos/seed/user1/40/40"}],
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

    const handleJoinProject = (ideaId: number) => {
        setIdeas(ideas.map(idea => {
            if (idea.id === ideaId) {
                const newMember: ProjectMember = { id: CURRENT_USER_ID, name: "You", avatar: "https://picsum.photos/seed/user1/40/40" };
                return { ...idea, members: [...idea.members, newMember] };
            }
            return idea;
        }));
        toast({ title: "Joined Project!", description: "You are now a member of the project." });
    };
    
    const handleRemoveMember = (ideaId: number, memberId: number) => {
        setIdeas(ideas.map(idea => {
            if (idea.id === ideaId) {
                return { ...idea, members: idea.members.filter(m => m.id !== memberId) };
            }
            return idea;
        }));
        toast({ title: "Member Removed", description: "The user has been removed from the project." });
    };

    return (
        <>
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
                    ideas.map(idea => {
                        const isOwner = idea.ownerId === CURRENT_USER_ID;
                        const isMember = idea.members.some(m => m.id === CURRENT_USER_ID);

                        return (
                            <Card key={idea.id}>
                                <Tabs defaultValue="details">
                                    <CardHeader>
                                        <CardTitle>{idea.title}</CardTitle>
                                        <div className="flex justify-between items-center">
                                            <TabsList>
                                                <TabsTrigger value="details">Details</TabsTrigger>
                                                <TabsTrigger value="team">
                                                    <Users className="mr-2 h-4 w-4" />
                                                    Team ({idea.members.length})
                                                </TabsTrigger>
                                            </TabsList>
                                            {isOwner && (
                                                <Button variant="outline" size="sm" onClick={() => handleEdit(idea)}>
                                                    <Pencil className="mr-2 h-4 w-4" /> Edit
                                                </Button>
                                            )}
                                        </div>
                                    </CardHeader>
                                    <TabsContent value="details" className="px-6">
                                        <p className="text-muted-foreground mb-4">{idea.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {idea.skills.split(',').map(skill => skill.trim() && (
                                                <Badge key={skill} variant="secondary">{skill.trim()}</Badge>
                                            ))}
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="team" className="px-6">
                                        <div className="space-y-4">
                                            {idea.members.map(member => (
                                                <div key={member.id} className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar className="h-8 w-8">
                                                            <AvatarImage src={member.avatar} data-ai-hint="person avatar" />
                                                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                                        </Avatar>
                                                        <p className="font-medium">{member.name}</p>
                                                    </div>
                                                    {isOwner && member.id !== CURRENT_USER_ID && (
                                                        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleRemoveMember(idea.id, member.id)}>
                                                            <UserMinus className="mr-2 h-4 w-4" />
                                                            Remove
                                                        </Button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </TabsContent>
                                    <CardFooter className="mt-4 flex justify-end">
                                        {!isMember && (
                                            <Button onClick={() => handleJoinProject(idea.id)}>
                                                <UserPlus className="mr-2 h-4 w-4" />
                                                Join Project
                                            </Button>
                                        )}
                                    </CardFooter>
                                </Tabs>
                            </Card>
                        );
                    })
                )}
            </div>
            <ProjectIdeaDialog
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSave={handleSaveIdea}
                projectIdea={editingIdea}
            />
        </>
    );
}

export function ProjectIdeasSection() {
    return (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
            <ProjectIdeasClient />
        </div>
    );
}

