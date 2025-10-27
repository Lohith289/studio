'use client';

import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

export function ChatbotFAB() {
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        asChild
                        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
                        size="icon"
                    >
                        <Link href="/ai-chatbot">
                            <Sparkles className="h-7 w-7" />
                            <span className="sr-only">Open AI Chatbot</span>
                        </Link>
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="left">
                    <p>AI Assistant</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}
