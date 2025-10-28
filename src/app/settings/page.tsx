'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function SettingsPage() {
    const { toast } = useToast();

    const handleSaveChanges = () => {
        toast({
            title: "Settings Saved",
            description: "Your notification preferences have been updated.",
        });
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
                        <h1 className="text-3xl font-bold font-headline">Settings</h1>
                        <p className="mt-2 text-muted-foreground">
                        Manage your application preferences.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        <Card>
                        <CardHeader>
                            <CardTitle>Appearance</CardTitle>
                            <CardDescription>
                            Customize the look and feel of the app.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                            <Label htmlFor="theme">Theme</Label>
                            <ThemeToggle />
                            </div>
                        </CardContent>
                        </Card>

                        <Card>
                        <CardHeader>
                            <CardTitle>Notifications</CardTitle>
                            <CardDescription>
                            Choose what alerts you want to receive.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                            <Label htmlFor="emergency-alerts">Emergency Alerts</Label>
                            <Switch id="emergency-alerts" defaultChecked disabled />
                            </div>
                            <div className="flex items-center justify-between">
                            <Label htmlFor="campus-announcements">Campus Announcements</Label>
                            <Switch id="campus-announcements" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                            <Label htmlFor="message-notifications">New Messages</Label>
                            <Switch id="message-notifications" defaultChecked />
                            </div>
                        </CardContent>
                        </Card>

                        <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                            <CardContent className="pt-6">
                                <Button onClick={handleSaveChanges}>Save Changes</Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
            <ChatbotFAB />
        </SidebarInset>
    </SidebarProvider>
  );
}
