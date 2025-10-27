
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Plus, Pencil, UserMinus, UserPlus, Users, MessageSquare, Send } from "lucide-react";
import { ProjectIdeaDialog } from "./project-idea-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

type ProjectMember = {
    id: number;
    name: string;
    avatar: string;
};

type ChatMessage = {
    id: number;
    senderId: number;
    senderName: string;
    senderAvatar: string;
    message: string;
    timestamp: string;
}

export type ProjectIdea = {
    id: number;
    title: string;
    description: string;
    skills: string;
    ownerId: number;
    members: ProjectMember[];
    chat: ChatMessage[];
};

// Assume current user for demo purposes
const CURRENT_USER_ID = 1;
const CURRENT_USER_NAME = "You";
const CURRENT_USER_AVATAR = "https://picsum.photos/seed/user1/40/40";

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
        ],
        chat: [
            { id: 1, senderId: 2, senderName: "Jane Doe", senderAvatar: "https://picsum.photos/seed/user2/40/40", message: "Hey! Great idea. I've got some experience with Firebase.", timestamp: "10:30 AM" },
            { id: 2, senderId: 1, senderName: "You", senderAvatar: "https://picsum.photos/seed/user1/40/40", message: "Awesome! Welcome aboard. We can start by outlining the main features.", timestamp: "10:32 AM" },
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
        ],
        chat: [],
    },
    {
        id: 3,
        title: "Smart Lost & Found",
        description: "A system using Bluetooth trackers and a web app to help students find lost items.",
        skills: "Next.js, Bluetooth API, Firestore",
        ownerId: 1,
        members: [
             { id: 1, name: "You", avatar: "https://picsum.photos/seed/user1/40/40" },
        ],
        chat: [],
    }
];


function ProjectIdeasClient() {
    const [ideas, setIdeas] = useState<ProjectIdea[]>(sampleIdeas);
    const [editingIdea, setEditingIdea] = useState<ProjectIdea | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [chatMessages, setChatMessages] = useState<{[key: number]: string}>({});
    const { toast } = useToast();
    
    const handleSaveIdea = (ideaData: Omit<ProjectIdea, 'id' | 'ownerId' | 'members' | 'chat'>) => {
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
                chat: [],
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

    const handleSendMessage = (ideaId: number) => {
        const message = chatMessages[ideaId]?.trim();
        if (!message) return;

        setIdeas(ideas.map(idea => {
            if (idea.id === ideaId) {
                const newChatMessage: ChatMessage = {
                    id: idea.chat.length + 1,
                    senderId: CURRENT_USER_ID,
                    senderName: CURRENT_USER_NAME,
                    senderAvatar: CURRENT_USER_AVATAR,
                    message,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                };
                return { ...idea, chat: [...idea.chat, newChatMessage] };
            }
            return idea;
        }));

        setChatMessages(prev => ({...prev, [ideaId]: ''}));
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
                                        <div className="flex justify-between items-start">
                                            <TabsList>
                                                <TabsTrigger value="details">Details</TabsTrigger>
                                                <TabsTrigger value="team">
                                                    <Users className="mr-2 h-4 w-4" />
                                                    Team ({idea.members.length})
                                                </TabsTrigger>
                                                {isMember && (
                                                    <TabsTrigger value="chat">
                                                        <MessageSquare className="mr-2 h-4 w-4" />
                                                        Chat
                                                    </TabsTrigger>
                                                )}
                                            </TabsList>
                                            {isOwner && (
                                                <Button variant="outline" size="sm" onClick={() => handleEdit(idea)}>
                                                    <Pencil className="mr-2 h-4 w-4" /> Edit
                                                </Button>
                                            )}
                                        </div>
                                    </CardHeader>
                                    <TabsContent value="details" className="px-6 pb-6">
                                        <p className="text-muted-foreground mb-4">{idea.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {idea.skills.split(',').map(skill => skill.trim() && (
                                                <Badge key={skill} variant="secondary">{skill.trim()}</Badge>
                                            ))}
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="team" className="px-6 pb-6">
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
                                    <TabsContent value="chat" className="px-6 pb-6">
                                        <div className="border rounded-lg h-80 flex flex-col">
                                            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                                                {idea.chat.map(chatMsg => (
                                                    <div key={chatMsg.id} className={`flex items-start gap-3 ${chatMsg.senderId === CURRENT_USER_ID ? 'justify-end' : ''}`}>
                                                        {chatMsg.senderId !== CURRENT_USER_ID && <Avatar className="h-8 w-8"><AvatarImage src={chatMsg.senderAvatar} /><AvatarFallback>{chatMsg.senderName.charAt(0)}</AvatarFallback></Avatar>}
                                                        <div className={`rounded-lg px-3 py-2 max-w-xs ${chatMsg.senderId === CURRENT_USER_ID ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                                            <p className="text-sm">{chatMsg.message}</p>
                                                            <p className={`text-xs mt-1 ${chatMsg.senderId === CURRENT_USER_ID ? 'text-primary-foreground/70' : 'text-muted-foreground/70'}`}>{chatMsg.senderName}, {chatMsg.timestamp}</p>
                                                        </div>
                                                        {chatMsg.senderId === CURRENT_USER_ID && <Avatar className="h-8 w-8"><AvatarImage src={chatMsg.senderAvatar} /><AvatarFallback>{chatMsg.senderName.charAt(0)}</AvatarFallback></Avatar>}
                                                    </div>
                                                ))}
                                                {idea.chat.length === 0 && <p className="text-center text-sm text-muted-foreground pt-4">No messages yet. Start the conversation!</p>}
                                            </div>
                                            <div className="p-2 border-t flex items-center gap-2">
                                                <Input 
                                                    placeholder="Type a message..." 
                                                    className="flex-1"
                                                    value={chatMessages[idea.id] || ''}
                                                    onChange={(e) => setChatMessages(prev => ({...prev, [idea.id]: e.target.value}))}
                                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(idea.id)}
                                                />
                                                <Button size="icon" onClick={() => handleSendMessage(idea.id)}><Send className="h-4 w-4"/></Button>
                                            </div>
                                        </div>
                                    </TabsContent>
                                    {!isMember && (
                                        <CardFooter className="mt-4 flex justify-end">
                                            <Button onClick={() => handleJoinProject(idea.id)}>
                                                <UserPlus className="mr-2 h-4 w-4" />
                                                Join Project
                                            </Button>
                                        </CardFooter>
                                    )}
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

    