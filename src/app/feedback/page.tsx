import { FeedbackSection } from "./components/feedback-section";
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function FeedbackPage() {
    return (
        <SidebarProvider>
            <Sidebar>
                <AppSidebar />
            </Sidebar>
            <SidebarInset>
                <Header />
                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-3xl font-bold font-headline">Website Feedback</h1>
                            <p className="mt-2 text-muted-foreground">
                                Share your ideas to help improve our website experience.
                            </p>
                        </div>

                        <FeedbackSection />
                    </div>
                </main>
                <ChatbotFAB />
            </SidebarInset>
        </SidebarProvider>
    )
}
