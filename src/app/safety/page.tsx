
'use client';

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, Send } from "lucide-react";
import { useState, useMemo } from "react";
import { useSearch } from "@/context/SearchProvider";
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

const alerts = [
    { title: "Tornado Warning Issued for County", description: "Seek shelter immediately in the lowest level of a sturdy building. Avoid windows.", time: "15 minutes ago" },
    { title: "Gas Leak Reported near Science Building", description: "The Science Building is being evacuated. Please avoid the area until further notice.", time: "1 hour ago" },
    { title: "Power Outage in North Campus", description: "Crews are working to restore power. Estimated time of restoration is 8:00 PM.", time: "3 hours ago" },
]

export default function SafetyPage() {
    const { searchQuery } = useSearch();
    const [concernType, setConcernType] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const { toast } = useToast();

    const filteredAlerts = useMemo(() => {
        if (!searchQuery) return alerts;
        return alerts.filter(alert => 
            alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            alert.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!concernType || !location || !description) {
            toast({
                variant: 'destructive',
                title: 'Incomplete Report',
                description: 'Please fill out all fields before submitting.',
            });
            return;
        }
        setSubmitting(true);
        setTimeout(() => { // Simulate network request
            toast({
                title: 'Report Submitted',
                description: 'Thank you for helping keep our campus safe.',
            });
            setConcernType('');
            setLocation('');
            setDescription('');
            setSubmitting(false);
        }, 1000);
    }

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
                            <h1 className="text-3xl font-bold font-headline">Safety & Emergency</h1>
                            <p className="mt-2 text-muted-foreground">
                                Stay informed with real-time alerts and report safety concerns.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-semibold font-headline">Active Alerts</h2>
                                    {searchQuery && (
                                        <p className="text-sm text-muted-foreground">Filtering for &quot;{searchQuery}&quot;</p>
                                    )}
                                </div>
                                {filteredAlerts.length > 0 ? (
                                    filteredAlerts.map((alert, index) => (
                                        <Alert key={index} variant="destructive">
                                            <AlertTriangle className="h-4 w-4" />
                                            <AlertTitle>{alert.title}</AlertTitle>
                                            <AlertDescription>
                                                <p>{alert.description}</p>
                                                <p className="text-xs text-destructive-foreground/70 mt-2">{alert.time}</p>
                                            </AlertDescription>
                                        </Alert>
                                    ))
                                ) : (
                                    <div className="text-center py-8 border-2 border-dashed rounded-lg">
                                        <p className="text-muted-foreground">
                                            {searchQuery ? 'No alerts match your search.' : 'No active alerts at this time.'}
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div>
                                <Card>
                                    <form onSubmit={handleSubmit}>
                                        <CardHeader>
                                            <CardTitle>Report a Concern</CardTitle>
                                            <CardDescription>
                                                See something, say something. Your reports help keep our campus safe.
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="concern-type">Type of Concern</Label>
                                                <Select value={concernType} onValueChange={setConcernType}>
                                                    <SelectTrigger id="concern-type">
                                                        <SelectValue placeholder="Select a category" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="safety-hazard">Safety Hazard</SelectItem>
                                                        <SelectItem value="suspicious-activity">Suspicious Activity</SelectItem>
                                                        <SelectItem value="maintenance">Maintenance Issue</SelectItem>
                                                        <SelectItem value="other">Other</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="location">Location</Label>
                                                <Input id="location" placeholder="e.g., Near the west entrance of the library" value={location} onChange={(e) => setLocation(e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="description">Description</Label>
                                                <Textarea id="description" placeholder="Provide a brief description of the issue." value={description} onChange={(e) => setDescription(e.target.value)} />
                                            </div>
                                        </CardContent>
                                        <CardFooter>
                                            <Button type="submit" className="w-full" disabled={submitting}>
                                                <Send className="mr-2 h-4 w-4" /> {submitting ? 'Submitting...' : 'Submit Report'}
                                            </Button>
                                        </CardFooter>
                                    </form>
                                </Card>
                            </div>
                        </div>
                    </div>
                </main>
                <ChatbotFAB />
            </SidebarInset>
        </SidebarProvider>
    )
}
