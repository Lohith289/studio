

'use client';

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ResourceDialog } from "./components/resource-dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { useSearch } from "@/context/SearchProvider";
import { formatDistanceToNow } from 'date-fns';
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

const initialResources = [
  { id: "1", name: "Main Library", type: "Library", occupancy: 78, updatedAt: new Date(Date.now() - 2 * 60 * 1000) },
  { id: "2", name: "Science Building - Comp Lab 1", type: "Computer Lab", occupancy: 92, updatedAt: new Date(Date.now() - 5 * 60 * 1000) },
  { id: "3", name: "Student Union", type: "Student Center", occupancy: 45, updatedAt: new Date(Date.now() - 10 * 60 * 1000) },
  { id: "4", name: "Chemistry Lab 3B", type: "Lab", occupancy: 25, updatedAt: new Date(Date.now() - 1 * 60 * 1000) },
  { id: "5", name: "Central Cafeteria", type: "Dining", occupancy: 60, updatedAt: new Date(Date.now() - 3 * 60 * 1000) },
  { id: "6", name: "Quiet Study Area - 3rd Floor", type: "Study Space", occupancy: 15, updatedAt: new Date(Date.now() - 8 * 60 * 1000) },
  { id: "7", name: "Engineering Building - Mac Lab", type: "Computer Lab", occupancy: 85, updatedAt: new Date(Date.now() - 4 * 60 * 1000) },
  { id: "8", name: "South Dining Hall", type: "Dining", occupancy: 33, updatedAt: new Date(Date.now() - 12 * 60 * 1000) },
];

const getStatusColor = (status: string) => {
    if (status.includes("Available")) return "bg-green-500";
    if (status.includes("Moderate")) return "bg-yellow-500";
    if (status.includes("Busy")) return "bg-orange-500";
    return "bg-red-500"; // Almost Full
}

const getStatusFromOccupancy = (occupancy: number) => {
    if (occupancy < 30) return "Available";
    if (occupancy < 60) return "Moderate";
    if (occupancy < 90) return "Busy";
    return "Almost Full";
}

export type Resource = {
    id: string;
    name: string;
    type: string;
    occupancy: number;
    updatedAt: Date;
};

function ResourcesClient() {
    const { searchQuery } = useSearch();
    const [resources, setResources] = useState(initialResources.map(r => ({...r, id: r.id.toString()})));
    const [editingResource, setEditingResource] = useState<Resource | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [time, setTime] = useState(new Date());
    const { toast } = useToast();

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 60 * 1000); // Update time every minute
        return () => clearInterval(timer);
    }, []);

    const filteredResources = useMemo(() => {
        if (!searchQuery) return resources;
        return resources.filter(resource =>
            resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            resource.type.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery, resources]);

    const handleSaveResource = (resourceData: Omit<Resource, 'id' | 'status' | 'updatedAt'>) => {
        if (editingResource) {
            // Edit existing resource
            setResources(resources.map(r => r.id === editingResource.id ? { ...editingResource, ...resourceData, updatedAt: new Date() } : r));
            toast({ title: "Resource Updated", description: `${resourceData.name} has been updated.` });
        } else {
            // Add new resource
            const newResource: Resource = {
                id: (resources.length + 1).toString(),
                ...resourceData,
                updatedAt: new Date(),
            };
            setResources([newResource, ...resources]);
            toast({ title: "Resource Added", description: `${newResource.name} has been added.` });
        }
        setIsDialogOpen(false);
        setEditingResource(null);
    };

    const handleDeleteResource = (resourceId: string) => {
        setResources(resources.filter(r => r.id !== resourceId));
        toast({ title: "Resource Deleted", description: `The resource has been removed.` });
    };

    const handleAddNew = () => {
        setEditingResource(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (resource: Resource) => {
        setEditingResource(resource);
        setIsDialogOpen(true);
    };


    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Resource Locator</h1>
                    <p className="mt-2 text-muted-foreground">
                        Find and manage available classrooms, libraries, labs, and study spaces in real-time.
                    </p>
                </div>
                <Button onClick={handleAddNew}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Resource
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredResources.map((resource) => {
                    const status = getStatusFromOccupancy(resource.occupancy);
                    return (
                        <Card key={resource.id} className="flex flex-col">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="font-headline text-lg">{resource.name}</CardTitle>
                                    <Badge variant="secondary">{resource.type}</Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                                <div className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${getStatusColor(status)}`}/>
                                    <span className="text-sm font-medium">{status}</span>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm text-muted-foreground mb-1">
                                        <span>Occupancy</span>
                                        <span>{resource.occupancy}%</span>
                                    </div>
                                    <Progress value={resource.occupancy} />
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <p className="text-xs text-muted-foreground">
                                    Last updated {formatDistanceToNow(resource.updatedAt, { addSuffix: true })}
                                </p>
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(resource)}>
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the resource.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDeleteResource(resource.id)}>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>

            <ResourceDialog 
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSave={handleSaveResource}
                resource={editingResource}
            />
        </div>
    )
}

export default function ResourcesPage() {
    return (
        <SidebarProvider>
            <Sidebar>
                <AppSidebar />
            </Sidebar>
            <SidebarInset>
                <Header />
                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <ResourcesClient />
                </main>
                <ChatbotFAB />
            </SidebarInset>
        </SidebarProvider>
    );
}
