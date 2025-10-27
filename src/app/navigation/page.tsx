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
import { Map, Pin, LocateFixed } from 'lucide-react';
import { StartingLocations } from './components/starting-locations';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import Image from 'next/image';

export default function NavigationPage() {
  const [startPoint, setStartPoint] = useState('');
  const [destination, setDestination] = useState('');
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
      return;
    }
    // Placeholder for navigation logic
    toast({
      title: 'Generating Route',
      description: `Finding directions from ${startPoint} to ${destination}.`,
    });
  };

  const locationImageSeed = location 
    ? `${location.latitude.toFixed(2)}${location.longitude.toFixed(2)}`.replace(/[\.-]/g, '')
    : 'default';

  return (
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
                  onChange={(e) => setStartPoint(e.target.value)}
                  suppressHydrationWarning={true}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">Destination</Label>
                <Input
                  id="destination"
                  placeholder="e.g., Science Building, Room 101"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  suppressHydrationWarning={true}
                />
              </div>
              <Button className="w-full" onClick={handleGetDirections}>
                <Pin className="mr-2 h-4 w-4" /> Get Directions
              </Button>
            </CardContent>
          </Card>

          <StartingLocations />
        </div>

        <div className="lg:col-span-2">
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
                  <Alert variant="destructive" className="bg-background/80 max-w-sm mx-auto">
                    <AlertTitle>Location Error</AlertTitle>
                    <AlertDescription>{locationError}</AlertDescription>
                  </Alert>
                ) : location ? (
                  <>
                    <Image 
                      src={`https://picsum.photos/seed/${locationImageSeed}/1200/675`}
                      alt="A visual representation of the current location"
                      fill
                      className="object-cover"
                      data-ai-hint="location landscape"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="relative z-10 flex flex-col items-center justify-center space-y-4 text-white">
                      <div className="relative flex items-center justify-center">
                          <div className="absolute h-8 w-8 bg-blue-500/50 rounded-full animate-ping" />
                          <LocateFixed className="h-8 w-8 text-white" />
                      </div>
                      <div className="backdrop-blur-sm bg-black/50 p-3 rounded-lg text-center">
                        <h3 className="text-lg font-semibold">Your Current Location</h3>
                        <div className="text-sm mt-1">
                            <code className="text-base">{location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</code>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-2 text-muted-foreground">
                    <LocateFixed className="h-12 w-12 text-muted-foreground/80 animate-pulse mx-auto" />
                    <p>Acquiring your location...</p>
                    <p className="text-xs text-muted-foreground/70">Please allow location access if prompted.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
