
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Map,
  Pin,
  LocateFixed,
  Building,
  Library,
  FlaskConical,
  Monitor,
  Utensils,
  Route,
} from 'lucide-react';
import { StartingLocations } from './components/starting-locations';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import Image from 'next/image';
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

const resources = [
  {
    name: 'Main Library',
    type: 'Library',
    icon: Library,
  },
  {
    name: 'Science Building - Comp Lab 1',
    type: 'Computer Lab',
    icon: Monitor,
  },
  { name: 'Student Union', type: 'Student Center', icon: Building },
  { name: 'Chemistry Lab 3B', type: 'Lab', icon: FlaskConical },
  { name: 'Central Cafeteria', type: 'Dining', icon: Utensils },
];

const sampleDirections = [
    "1. Head east from the Main Library entrance. \n2. Turn left at the central plaza. \n3. The Science Building will be on your right in 200 feet.",
    "1. Start at the Student Union. \n2. Follow the main path north past the fountain. \n3. Turn right after the bookstore. Your destination, Room 101, is the third door on the left.",
    "1. From the parking garage, take the elevator to the ground floor. \n2. Walk towards the campus green. \n3. The destination will be the large glass building directly ahead.",
    "1. Go south from the Cafeteria. \n2. Take the first right turn. \n3. Walk for about 3 minutes; the destination is on your left, opposite the gymnasium."
];

export default function NavigationPage() {
  const [startPoint, setStartPoint] = useState('');
  const [destination, setDestination] = useState('');
  const [directions, setDirections] = useState<string | null>(null);
  const { toast } = useToast();
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      toast({
        variant: 'destructive',
        title: 'Geolocation Not Supported',
        description: 'Your browser does not support geolocation.',
      });
      return;
    }

    const success = (position: GeolocationPosition) => {
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
      setLocationError(null);
    };

    const error = () => {
      setLocationError('Unable to retrieve your location.');
      toast({
        variant: 'destructive',
        title: 'Location Access Denied',
        description:
          'Please enable location permissions in your browser settings to use this feature.',
      });
    };

    navigator.geolocation.getCurrentPosition(success, error);

    // Watch for location changes
    const watcher = navigator.geolocation.watchPosition(success, error);

    // Cleanup watcher on component unmount
    return () => navigator.geolocation.clearWatch(watcher);
  }, [toast, isClient]);

  const handleGetDirections = () => {
    if (!startPoint || !destination) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please enter both a starting point and a destination.',
      });
      setDirections(null);
      return;
    }
    
    const randomIndex = Math.floor(Math.random() * sampleDirections.length);
    setDirections(sampleDirections[randomIndex]);

    toast({
      title: 'Route Generated',
      description: `Showing directions from ${startPoint} to ${destination}.`,
    });
  };

  const handleStartPointChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStartPoint(e.target.value);
    if (directions) {
        setDirections(null);
    }
  };

  const handleDestinationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDestination(e.target.value);
    if (directions) {
        setDirections(null);
    }
  };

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
                        <h1 className="text-3xl font-bold font-headline">Smart Navigation</h1>
                        <p className="mt-2 text-muted-foreground">
                        Real-time indoor and outdoor navigation across campus.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        <div className="lg:col-span-1 space-y-8">
                        <Card>
                            <CardHeader>
                            <CardTitle>Find Your Way</CardTitle>
                            <CardDescription>
                                Enter your starting point and destination to get directions.
                            </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="start">Starting Point</Label>
                                <Input
                                id="start"
                                placeholder="e.g., Main Library"
                                value={startPoint}
                                onChange={handleStartPointChange}
                                suppressHydrationWarning={true}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="destination">Destination</Label>
                                <Input
                                id="destination"
                                placeholder="e.g., Science Building, Room 101"
                                value={destination}
                                onChange={handleDestinationChange}
                                suppressHydrationWarning={true}
                                />
                            </div>
                            <Button className="w-full" onClick={handleGetDirections}>
                                <Pin className="mr-2 h-4 w-4" /> Get Directions
                            </Button>
                            </CardContent>
                        </Card>

                        {directions && (
                            <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                <Route className="h-5 w-5" /> Your Directions
                                </CardTitle>
                                <CardDescription>
                                Follow these steps to reach your destination.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="whitespace-pre-line text-sm text-muted-foreground">
                                {directions}
                                </p>
                            </CardContent>
                            </Card>
                        )}

                        <StartingLocations />
                        </div>

                        <div className="lg:col-span-2 space-y-8">
                        <Card className="overflow-hidden">
                            <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Map className="h-5 w-5" /> Live Map
                            </CardTitle>
                            </CardHeader>
                            <CardContent>
                            <div className="relative aspect-video w-full rounded-lg border bg-muted flex flex-col items-center justify-center p-4 text-center">
                                {!isClient ? (
                                <div className="space-y-2 text-muted-foreground">
                                    <LocateFixed className="h-12 w-12 text-muted-foreground/80 animate-pulse mx-auto" />
                                    <p>Loading Map...</p>
                                </div>
                                ) : locationError ? (
                                <Alert
                                    variant="destructive"
                                    className="bg-background/80 max-w-sm mx-auto"
                                >
                                    <AlertTitle>Location Error</AlertTitle>
                                    <AlertDescription>{locationError}</AlertDescription>
                                </Alert>
                                ) : location ? (
                                <>
                                    <Image
                                    src="https://images.unsplash.com/photo-1593642702821-c84b36d9d15c?w=1200&h=675&fit=crop"
                                    alt="A visual representation of the campus map"
                                    fill
                                    className="object-cover"
                                    data-ai-hint="map abstract"
                                    />
                                    <div className="absolute inset-0 bg-black/50" />
                                    <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 text-white">
                                    <div className="backdrop-blur-sm bg-black/50 p-3 rounded-lg text-center self-start w-full max-w-xs">
                                        <h3 className="text-lg font-semibold flex items-center justify-center gap-2">
                                        <LocateFixed className="h-5 w-5" /> Your Location
                                        </h3>
                                        <div className="text-sm mt-1">
                                        <code className="text-base">
                                            {location.latitude.toFixed(4)},{' '}
                                            {location.longitude.toFixed(4)}
                                        </code>
                                        </div>
                                    </div>
                                    <div className="backdrop-blur-sm bg-black/50 p-4 rounded-lg">
                                        <h4 className="text-md font-semibold mb-2">
                                        Nearby Resources
                                        </h4>
                                        <ul className="space-y-2 text-left">
                                        {resources.map((resource, index) => (
                                            <li
                                            key={index}
                                            className="flex items-center gap-3 text-sm"
                                            >
                                            <resource.icon className="h-5 w-5 text-accent" />
                                            <span>{resource.name}</span>
                                            </li>
                                        ))}
                                        </ul>
                                    </div>
                                    </div>
                                </>
                                ) : (
                                <div className="space-y-2 text-muted-foreground">
                                    <LocateFixed className="h-12 w-12 text-muted-foreground/80 animate-pulse mx-auto" />
                                    <p>Acquiring your location...</p>
                                    <p className="text-xs text-muted-foreground/70">
                                    Please allow location access if prompted.
                                    </p>
                                </div>
                                )}
                            </div>
                            </CardContent>
                        </Card>
                        </div>
                    </div>
                </div>
            </main>
            <ChatbotFAB />
        </SidebarInset>
    </SidebarProvider>
  );
}
