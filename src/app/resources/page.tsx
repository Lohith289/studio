
'use client';

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Search, Building, Library, FlaskConical, Monitor, Utensils, Plus, Pencil, Trash2 } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ResourceDialog } from "./components/resource-dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

const initialResources = [
  { id: "1", name: "Main Library", type: "Library", icon: Library, occupancy: 78, status: "Busy" },
  { id: "2", name: "Science Building - Comp Lab 1", type: "Computer Lab", icon: Monitor, occupancy: 92, status: "Almost Full" },
  { id: "3", name: "Student Union", type: "Student Center", icon: Building, occupancy: 45, status: "Moderate" },
  { id: "4", name: "Chemistry Lab 3B", type: "Lab", icon: FlaskConical, occupancy: 25, status: "Available" },
  { id: "5", name: "Central Cafeteria", type: "Dining", icon: Utensils, occupancy: 60, status: "Busy" },
  { id: "6", name: "Quiet Study Area - 3rd Floor", type: "Study Space", icon: Library, occupancy: 15, status: "Available" },
  { id: "7", name: "Engineering Building - Mac Lab", type: "Computer Lab", icon: Monitor, occupancy: 85, status: "Busy" },
  { id: "8", name: "South Dining Hall", type: "Dining", icon: Utensils, occupancy: 33, status: "Moderate" },
];

const getStatusColor = (status: string) => {
    switch (status) {
        case "Available": return "bg-green-500";
        case "Moderate": return "bg-yellow-500";
        case "Busy": return "bg-orange-500";
        case "Almost Full": return "bg-red-500";
        default: return "bg-gray-500";
    }
}

const getStatusFromOccupancy = (occupancy: number) => {
    if (occupancy < 30) return "Available";
    if (occupancy < 60) return "Moderate";
    if (occupancy < 90) return "Busy";
    return "Almost Full";
}

const iconMap: { [key: string]: React.ElementType } = {
    Library: Library,
    "Computer Lab": Monitor,
    "Student Center": Building,
    Lab: FlaskConical,
    Dining: Utensils,
    "Study Space": Library,
};

export type Resource = {
    id: string;
    name: string;
    type: string;
    occupancy: number;
    status: string;
};


export default function ResourcesPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [resources, setResources] = useState<Resource[]>(initialResources.map(r => ({...r, id: r.id.toString()})));
    const [editingResource, setEditingResource] = useState<Resource | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { toast } = useToast();

    const filteredResources = useMemo(() => {
        if (!searchTerm) return resources;
        return resources.filter(resource =>
            resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resource.type.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, resources]);

    const handleSaveResource = (resourceData: Omit<Resource, 'id' | 'status'>) => {
        if (editingResource) {
            // Edit existing resource
            setResources(resources.map(r => r.id === editingResource.id ? { ...editingResource, ...resourceData, status: getStatusFromOccupancy(resourceData.occupancy) } : r));
            toast({ title: "Resource Updated", description: `${resourceData.name} has been updated.` });
        } else {
            // Add new resource
            const newResource: Resource = {
                id: (resources.length + 1).toString(),
                ...resourceData,
                status: getStatusFromOccupancy(resourceData.occupancy),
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

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search for a resource (e.g., 'Computer Lab')" 
                    className="pl-10 text-lg py-6"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)} 
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredResources.map((resource) => (
                    <Card key={resource.id} className="flex flex-col">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <CardTitle className="font-headline text-lg">{resource.name}</CardTitle>
                                <Badge variant="secondary">{resource.type}</Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <div className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-full ${getStatusColor(resource.status)}`}/>
                                <span className="text-sm font-medium">{resource.status}</span>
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
                            <p className="text-xs text-muted-foreground">Last updated 2 minutes ago</p>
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
                ))}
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
