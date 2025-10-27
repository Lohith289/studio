
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearch } from "@/context/SearchProvider";
import { Bell, MessageCircle, Send, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ProjectIdea } from "@/lib/project-data";
import { sampleIdeas } from "@/lib/project-data";
import Link from "next/link";


const announcements = [
    { title: "Campus-wide WiFi Upgrade", date: "2024-10-26", sender: "IT Services", content: "We are pleased to announce a campus-wide WiFi upgrade starting next week..." },
    { title: "Volunteers Needed for Charity Run", date: "2024-10-24", sender: "Student Life Office", content: "Sign up to be a volunteer for our annual charity run and make a difference!" },
];

type ChatMessage = {
    sender: 'user' | 'other';
    text: string;
    time: string;
};

type Message = {
    id: number;
    name: string;
    lastMessage: string;
    time: string;
    avatar: string;
    chatHistory: ChatMessage[];
};

const initialMessages: Message[] = [
    { 
        id: 1,
        name: "Alice Johnson", 
        lastMessage: "Hey, are you free to study later?", 
        time: "2:30 PM", 
        avatar: "https://picsum.photos/seed/msg1/40/40",
        chatHistory: [
            { sender: 'other', text: "Just a reminder about the project deadline tomorrow.", time: "1:00 PM" },
            { sender: 'user', text: "Thanks! I'm almost done with my part.", time: "1:05 PM" },
            { sender: 'other', text: "Hey, are you free to study later?", time: "2:30 PM" },
        ]
    },
    { 
        id: 2,
        name: "Project Group: CS451", 
        lastMessage: "Let's meet at 5 PM in the library.", 
        time: "1:15 PM", 
        avatar: "https://picsum.photos/seed/msg2/40/40",
        chatHistory: [
             { sender: 'other', text: "Let's meet at 5 PM in the library.", time: "1:15 PM" },
        ]
    },
    { 
        id: 3,
        name: "Dr. Evans", 
        lastMessage: "Your assignment has been graded.", 
        time: "11:45 AM", 
        avatar: "https://picsum.photos/seed/msg3/40/40",
        chatHistory: [
             { sender: 'other', text: "Your assignment has been graded.", time: "11:45 AM" },
        ]
    },
];

export default function CommunicationPage() {
    const router = useRouter();
    const { searchQuery } = useSearch();
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [selectedChat, setSelectedChat] = useState<Message | null>(null);
    const [newMessage, setNewMessage] = useState('');
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const [projectGroups] = useState<ProjectIdea[]>(sampleIdeas);

    useEffect(() => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
    }, [selectedChat?.chatHistory]);


    const filteredMessages = useMemo(() => {
        if (!searchQuery) return messages;
        return messages.filter(msg =>
            msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            msg.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery, messages]);

    const handleSendMessage = () => {
        if (!newMessage.trim() || !selectedChat) return;
        
        const newChatMessage: ChatMessage = {
            sender: 'user',
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        const updatedMessages = messages.map(msg => {
            if (msg.id === selectedChat.id) {
                const updatedChat = {
                    ...msg,
                    chatHistory: [...msg.chatHistory, newChatMessage],
                    lastMessage: newMessage,
                    time: newChatMessage.time,
                };
                setSelectedChat(updatedChat);
                return updatedChat;
            }
            return msg;
        });

        // Move the updated chat to the top
        const updatedChat = updatedMessages.find(m => m.id === selectedChat.id)!;
        const otherChats = updatedMessages.filter(m => m.id !== selectedChat.id);
        
        setMessages([updatedChat, ...otherChats]);
        setNewMessage('');
    }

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
                        <div className="w-1/3 border-r flex flex-col">
                             <div className="p-4 border-b">
                                <p className="text-sm text-muted-foreground truncate">
                                    {searchQuery ? (
                                        <>
                                            Filtering for: <span className="font-semibold text-foreground">{searchQuery}</span>
                                        </>
                                    ) : "Use the top search bar to filter."}
                                </p>
                            </div>
                            <div className="p-2 flex-1 overflow-y-auto">
                                {filteredMessages.map((msg) => (
                                    <div 
                                        key={msg.id} 
                                        className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${selectedChat?.id === msg.id ? 'bg-muted' : 'hover:bg-muted'}`}
                                        onClick={() => setSelectedChat(msg)}
                                    >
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
                            {selectedChat ? (
                                <>
                                    <div className="p-4 border-b flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={selectedChat.avatar} data-ai-hint="person avatar" />
                                            <AvatarFallback>{selectedChat.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <h3 className="font-semibold">{selectedChat.name}</h3>
                                    </div>
                                    <div ref={chatContainerRef} className="flex-1 p-4 space-y-4 overflow-y-auto bg-muted/20">
                                        {selectedChat.chatHistory.map((chat, index) => (
                                            <div key={index} className={`flex items-start gap-3 ${chat.sender === 'user' ? 'justify-end' : ''}`}>
                                                {chat.sender === 'other' && <Avatar className="h-8 w-8"><AvatarImage src={selectedChat.avatar} /><AvatarFallback>{selectedChat.name.charAt(0)}</AvatarFallback></Avatar>}
                                                <div className={`rounded-lg px-3 py-2 max-w-xs ${chat.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                                    <p className="text-sm">{chat.text}</p>
                                                    <p className={`text-xs mt-1 ${chat.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground/70'}`}>{chat.time}</p>
                                                </div>
                                                {chat.sender === 'user' && <Avatar className="h-8 w-8"><AvatarImage src="https://picsum.photos/seed/currentuser/40/40" /><AvatarFallback>Y</AvatarFallback></Avatar>}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-4 border-t flex items-center gap-2">
                                        <Input 
                                            placeholder="Type a message..." 
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                        />
                                        <Button size="icon" onClick={handleSendMessage}><Send className="h-4 w-4"/></Button>
                                    </div>
                                </>
                            ) : (
                                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                                    Select a conversation to start messaging.
                                </div>
                            )}
                        </div>
                    </Card>
                </TabsContent>

                <TabsContent value="groups" className="mt-6">
                     <Card>
                        <CardHeader>
                            <CardTitle>Project Groups</CardTitle>
                            <CardDescription>
                                Your project group chats. Click to view the project.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {projectGroups.map(group => (
                                 <Link href="/projects" key={group.id} className="block">
                                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors">
                                        <Avatar>
                                            <AvatarImage src={`https://picsum.photos/seed/proj${group.id}/40/40`} data-ai-hint="project logo" />
                                            <AvatarFallback>{group.title.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <p className="font-semibold">{group.title}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {group.members.length} member{group.members.length === 1 ? '' : 's'}
                                            </p>
                                        </div>
                                        <div className="flex -space-x-2 overflow-hidden">
                                            {group.members.slice(0, 3).map(member => (
                                                <Avatar key={member.id} className="h-6 w-6 border-2 border-background">
                                                    <AvatarImage src={member.avatar} data-ai-hint="person avatar" />
                                                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                             {projectGroups.length === 0 && (
                                <div className="text-center text-muted-foreground py-8">
                                    <p>You haven't joined any project groups yet.</p>
                                    <Button variant="link" className="mt-2" onClick={() => router.push('/projects')}>
                                        Explore projects
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
