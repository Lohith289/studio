'use client';

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Search, Building, Library, FlaskConical, Monitor, Utensils } from "lucide-react";
import { useState, useMemo } from "react";

const allResources = [
  { name: "Main Library", type: "Library", icon: Library, occupancy: 78, status: "Busy" },
  { name: "Science Building - Comp Lab 1", type: "Computer Lab", icon: Monitor, occupancy: 92, status: "Almost Full" },
  { name: "Student Union", type: "Student Center", icon: Building, occupancy: 45, status: "Moderate" },
  { name: "Chemistry Lab 3B", type: "Lab", icon: FlaskConical, occupancy: 25, status: "Available" },
  { name: "Central Cafeteria", type: "Dining", icon: Utensils, occupancy: 60, status: "Busy" },
  { name: "Quiet Study Area - 3rd Floor", type: "Study Space", icon: Library, occupancy: 15, status: "Available" },
  { name: "Engineering Building - Mac Lab", type: "Computer Lab", icon: Monitor, occupancy: 85, status: "Busy" },
  { name: "South Dining Hall", type: "Dining", icon: Utensils, occupancy: 33, status: "Moderate" },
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

export default function ResourcesPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const filteredResources = useMemo(() => {
        if (!searchTerm) return allResources;
        return allResources.filter(resource =>
            resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resource.type.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Resource Locator</h1>
                <p className="mt-2 text-muted-foreground">
                    Find available classrooms, libraries, labs, and study spaces in real-time.
                </p>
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
                    <Card key={resource.name} className="flex flex-col">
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
                        <CardFooter>
                            <p className="text-xs text-muted-foreground">Last updated 2 minutes ago</p>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
