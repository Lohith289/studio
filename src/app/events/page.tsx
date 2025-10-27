import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Calendar, Clock, MapPin, Search, Ticket } from "lucide-react";
import Image from "next/image";

const events = [
    { 
        title: "Annual Music Festival", 
        category: "Campus Life", 
        date: "Nov 12, 2024", 
        time: "6:00 PM - 10:00 PM",
        location: "Main Quad",
        image: PlaceHolderImages.find(img => img.id === 'event-music-festival')
    },
    { 
        title: "AI & The Future Workshop", 
        category: "Academics", 
        date: "Nov 15, 2024", 
        time: "2:00 PM - 4:00 PM",
        location: "Engineering Hall, Room 201",
        image: PlaceHolderImages.find(img => img.id === 'event-tech-workshop')
    },
    { 
        title: "Student Art Exhibition", 
        category: "Arts & Culture", 
        date: "Nov 18 - 22, 2024", 
        time: "10:00 AM - 5:00 PM Daily",
        location: "Fine Arts Gallery",
        image: PlaceHolderImages.find(img => img.id === 'event-art-exhibition')
    },
];

export default function EventsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Campus Events</h1>
                <p className="mt-2 text-muted-foreground">
                    Discover workshops, seminars, and fun activities happening on campus.
                </p>
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search events..." className="pl-10" />
                </div>
                <Button variant="outline">Filter</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event, index) => (
                    <Card key={index} className="overflow-hidden flex flex-col group">
                        {event.image && (
                            <div className="overflow-hidden">
                                <Image 
                                    src={event.image.imageUrl} 
                                    alt={event.image.description} 
                                    width={600} 
                                    height={400} 
                                    data-ai-hint={event.image.imageHint}
                                    className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                        )}
                        <CardHeader>
                            <p className="text-sm font-medium text-primary">{event.category}</p>
                            <CardTitle className="font-headline">{event.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 flex-grow">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{event.location}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">
                                <Ticket className="mr-2 h-4 w-4" />
                                Register Now
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
