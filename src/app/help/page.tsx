import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

const faqs = [
    {
        question: "How do I use the Smart Navigation feature?",
        answer: "Go to the Navigation page, enter your starting point and destination in the provided fields, and click 'Get Directions'. The map will show you the optimal route."
    },
    {
        question: "How can I find an available computer lab?",
        answer: "Visit the Resource Locator page. You can filter or search for 'Computer Lab' to see a list of labs and their real-time occupancy status."
    },
    {
        question: "What should I do in case of an emergency alert?",
        answer: "Stay calm and follow the instructions provided in the alert. For specific alerts like a fire or security threat, check the Safety page for more details and guidance."
    },
    {
        question: "How do I report a maintenance issue?",
        answer: "On the Safety page, use the 'Report a Concern' form. Select 'Maintenance Issue' as the category and provide a description and location of the problem."
    }
]

export default function HelpPage() {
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
                        <h1 className="text-3xl font-bold font-headline">Help & Support</h1>
                        <p className="mt-2 text-muted-foreground">
                        Find answers to common questions and get help with the app.
                        </p>
                    </div>

                    <Card>
                        <CardHeader>
                        <CardTitle>Frequently Asked Questions</CardTitle>
                        <CardDescription>
                            Here are some common questions about using UniVerse.
                        </CardDescription>
                        </CardHeader>
                        <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                            {faqs.map((faq, index) => (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                                    <AccordionContent>
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        </CardContent>
                    </Card>
                </div>
            </main>
            <ChatbotFAB />
        </SidebarInset>
    </SidebarProvider>
  );
}
