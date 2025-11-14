'use client';

import { chatbot } from "@/ai/flows/chatbot-flow";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";
import { useToast } from "@/hooks/use-toast";
import { Send, Sparkles } from "lucide-react";
import { FormEvent, useRef, useState, useEffect } from "react";
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

type Message = {
    sender: 'user' | 'bot';
    text: string;
};

export default function AiChatbotPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage: Message = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const result = await chatbot({ message: input });
            const botMessage: Message = { sender: 'bot', text: result.response };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("AI chatbot error:", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'The AI chatbot is currently unavailable. Please try again later.'
            });
            // remove the user message if the bot fails to respond
            setMessages(prev => prev.slice(0, prev.length - 1));
        } finally {
            setLoading(false);
        }
    };

    return (
        <SidebarProvider>
            <Sidebar collapsible="none">
                <AppSidebar />
            </Sidebar>
            <SidebarInset>
                <Header />
                <main className="flex-1">
                    <div className="flex flex-col h-[calc(100vh-4rem)]">
                        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                            {messages.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <div className="p-4 bg-primary/10 rounded-full mb-4">
                                    <Sparkles className="w-10 h-10 text-primary" />
                                    </div>
                                    <h1 className="text-3xl font-bold font-headline">AI Assistant</h1>
                                    <p className="mt-2 text-muted-foreground max-w-md">
                                    I'm UniVerse, your smart campus assistant. How can I help you today?
                                    </p>
                                </div>
                            ) : (
                                messages.map((message, index) => (
                                    <div key={index} className={`flex items-start gap-4 ${message.sender === 'user' ? 'justify-end' : ''}`}>
                                        {message.sender === 'bot' && (
                                            <Avatar className="w-9 h-9 border">
                                                <div className="bg-primary/80 h-full w-full flex items-center justify-center">
                                                <Logo className="h-5 w-5 text-primary-foreground" />
                                                </div>
                                            </Avatar>
                                        )}
                                        <div className={`rounded-lg px-4 py-3 max-w-xl shadow-sm ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card'}`}>
                                            <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                                        </div>
                                        {message.sender === 'user' && (
                                            <Avatar className="w-9 h-9">
                                                <AvatarImage src="https://picsum.photos/seed/currentuser/40/40" />
                                                <AvatarFallback>Y</AvatarFallback>
                                            </Avatar>
                                        )}
                                    </div>
                                ))
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="p-4 border-t bg-background">
                            <form onSubmit={handleSubmit} className="flex items-center gap-2">
                                <Input
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    placeholder="Ask me anything about campus..."
                                    className="flex-1"
                                    disabled={loading}
                                />
                                <Button type="submit" size="icon" disabled={loading || !input.trim()}>
                                    {loading ? <Sparkles className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                                </Button>
                            </form>
                        </div>
                    </div>
                </main>
                <ChatbotFAB />
            </SidebarInset>
        </SidebarProvider>
    );
}
