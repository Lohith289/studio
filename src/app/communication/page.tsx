'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useSearch } from "@/context/SearchProvider";
import { Bell, MessageCircle, Users } from "lucide-react";
import { useState, useMemo } from "react";

const announcements = [
    { title: "Campus-wide WiFi Upgrade", date: "2024-10-26", sender: "IT Services", content: "We are pleased to announce a campus-wide WiFi upgrade starting next week..." },
    { title: "Volunteers Needed for Charity Run", date: "2024-10-24", sender: "Student Life Office", content: "Sign up to be a volunteer for our annual charity run and make a difference!" },
];

const messages = [
    { name: "Alice Johnson", lastMessage: "Hey, are you free to study later?", time: "2:30 PM", avatar: "https://picsum.photos/seed/msg1/40/40" },
    { name: "Project Group: CS451", lastMessage: "Let's meet at 5 PM in the library.", time: "1:15 PM", avatar: "https://picsum.photos/seed/msg2/40/40" },
    { name: "Dr. Evans", lastMessage: "Your assignment has been graded.", time: "11:45 AM", avatar: "https://picsum.photos/seed/msg3/40/40" },
];

export default function CommunicationPage() {
    const { toast } = useToast();
    const { searchQuery } = useSearch();

    const handleCreateGroup = () => {
        toast({
            title: "Feature not available",
            description: "Creating new groups is coming soon!",
        });
    }

    const filteredMessages = useMemo(() => {
        if (!searchQuery) return messages;
        return messages.filter(msg =>
            msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            msg.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Communication Hub</h1>
                <p className="mt-2 text-muted-foreground">
                    Your central place for announcements, messages, and collaborations.
                </p>
            </div>

            <Tabs defaultValue="announcements" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="announcements"><Bell className="mr-2 h-4 w-4"/>Announcements</TabsTrigger>
                    <TabsTrigger value="messages"><MessageCircle className="mr-2 h-4 w-4"/>Messages</TabsTrigger>
                    <TabsTrigger value="groups"><Users className="mr-2 h-4 w-4"/>Groups</TabsTrigger>
                </TabsList>
                
                <TabsContent value="announcements" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Latest Announcements</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {announcements.map((item, index) => (
                                <div key={index}>
                                    <h3 className="font-semibold">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">From {item.sender} on {item.date}</p>
                                    <p className="mt-2 text-sm">{item.content}</p>
                                    {index < announcements.length - 1 && <Separator className="mt-6" />}
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="messages" className="mt-6">
                    <Card className="h-[600px] flex">
                        <div className="w-1/3 border-r">
                             <div className="p-4 border-b">
                                <p className="text-sm text-muted-foreground">Using global search...</p>
                            </div>
                            <div className="p-2">
                                {filteredMessages.map((msg, index) => (
                                    <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer">
                                        <Avatar>
                                            <AvatarImage src={msg.avatar} data-ai-hint="person avatar" />
                                            <AvatarFallback>{msg.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 overflow-hidden">
                                            <div className="flex justify-between items-center">
                                                <p className="font-semibold truncate">{msg.name}</p>
                                                <p className="text-xs text-muted-foreground">{msg.time}</p>
                                            </div>
                                            <p className="text-sm text-muted-foreground truncate">{msg.lastMessage}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="w-2/3 flex flex-col">
                            <div className="flex-1 flex items-center justify-center text-muted-foreground">
                                Select a conversation to start messaging.
                            </div>
                            <div className="p-4 border-t">
                                <Input placeholder="Type a message..." />
                            </div>
                        </div>
                    </Card>
                </TabsContent>

                <TabsContent value="groups" className="mt-6">
                     <Card>
                        <CardHeader>
                            <CardTitle>Collaboration Groups</CardTitle>
                            <CardDescription>You have no active groups. Create one to get started.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center text-center py-16">
                            <Users className="h-16 w-16 text-muted-foreground mb-4"/>
                            <h3 className="text-xl font-semibold">No Groups Yet</h3>
                            <p className="text-muted-foreground">Create or join a group to collaborate on projects.</p>
                            <Button className="mt-4" onClick={handleCreateGroup}>Create New Group</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
