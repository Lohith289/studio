'use client';

import Image from 'next/image';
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
import { Map, Pin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { StartingLocations } from './components/starting-locations';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function NavigationPage() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'campus-map');
  const [startPoint, setStartPoint] = useState('');
  const [destination, setDestination] = useState('');
  const { toast } = useToast();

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
                <Input id="start" placeholder="e.g., Main Library" value={startPoint} onChange={(e) => setStartPoint(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">Destination</Label>
                <Input id="destination" placeholder="e.g., Science Building, Room 101" value={destination} onChange={(e) => setDestination(e.target.value)} />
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
                <Map className="h-5 w-5" /> Campus Map
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mapImage && (
                <div className="relative aspect-[4/3] w-full rounded-lg border">
                  <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={mapImage.imageHint}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
