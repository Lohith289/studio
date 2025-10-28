
'use client';

import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Upload, Package, PackageCheck, Phone, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useSearch } from '@/context/SearchProvider';
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';


type LostAndFoundItem = {
  id: number;
  name: string;
  description: string;
  location: string;
  status: 'Lost' | 'Found';
  contactPhone: string;
  image: string | null;
  reportedAt: Date;
};

const initialItems: LostAndFoundItem[] = [
  {
    id: 1,
    name: 'Blue Water Bottle',
    description: 'A standard blue plastic water bottle, half full.',
    location: 'Main Library, 2nd floor',
    status: 'Found',
    contactPhone: '555-0101',
    image: 'https://picsum.photos/seed/item1/300/200',
    reportedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
  },
  {
    id: 2,
    name: 'Calculus Textbook',
    description: 'Has a coffee stain on the front cover.',
    location: 'Science Building, Room 101',
    status: 'Lost',
    contactPhone: '555-0102',
    image: 'https://picsum.photos/seed/item2/300/200',
    reportedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
  {
    id: 3,
    name: 'Set of Keys',
    description: 'Car key and two house keys on a university keychain.',
    location: 'Student Union Parking Lot',
    status: 'Found',
    contactPhone: '555-0103',
    image: 'https://picsum.photos/seed/item3/300/200',
    reportedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
];

export default function LostAndFoundPage() {
  const { toast } = useToast();
  const { searchQuery } = useSearch();
  const [items, setItems] = useState<LostAndFoundItem[]>(initialItems);
  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [status, setStatus] = useState<'Lost' | 'Found'>('Lost');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredItems = useMemo(() => {
    if (!searchQuery) return items;
    return items.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, items]);


  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStatusChange = (itemId: number) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        const newStatus = item.status === 'Lost' ? 'Found' : 'Lost';
        toast({
          title: 'Status Updated',
          description: `"${item.name}" has been marked as ${newStatus}.`
        });
        return { ...item, status: newStatus };
      }
      return item;
    }));
  };
  
  const handleDeleteItem = (itemId: number) => {
    setItems(items.filter(item => item.id !== itemId));
    toast({
        title: 'Item Deleted',
        description: 'The report has been successfully deleted.',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !description || !location || !contactPhone) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all required fields, including contact phone.',
      });
      return;
    }
    setSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      const newItem: LostAndFoundItem = {
        id: items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1,
        name: itemName,
        description,
        location,
        status,
        contactPhone,
        image: imagePreview,
        reportedAt: new Date(),
      };
      setItems([newItem, ...items]);

      // Reset form
      setItemName('');
      setDescription('');
      setLocation('');
      setContactPhone('');
      setStatus('Lost');
      setImagePreview(null);
      setSubmitting(false);

      toast({
        title: 'Item Reported',
        description: `Your ${status.toLowerCase()} item has been successfully reported.`,
      });
    }, 1000);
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
                        <h1 className="text-3xl font-bold font-headline">Lost &amp; Found</h1>
                        <p className="mt-2 text-muted-foreground">
                        Report and search for lost or found items on campus.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        <div className="lg:col-span-1">
                        <Card>
                            <form onSubmit={handleSubmit}>
                            <CardHeader>
                                <CardTitle>Report an Item</CardTitle>
                                <CardDescription>
                                Fill out the form below to report a lost or found item.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <Select
                                    value={status}
                                    onValueChange={(value: 'Lost' | 'Found') => setStatus(value)}
                                >
                                    <SelectTrigger id="status">
                                    <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                    <SelectItem value="Lost">I Lost Something</SelectItem>
                                    <SelectItem value="Found">I Found Something</SelectItem>
                                    </SelectContent>
                                </Select>
                                </div>
                                <div className="space-y-2">
                                <Label htmlFor="itemName">Item Name</Label>
                                <Input
                                    id="itemName"
                                    value={itemName}
                                    onChange={(e) => setItemName(e.target.value)}
                                    placeholder="e.g., Black Leather Wallet"
                                />
                                </div>
                                <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Provide details about the item."
                                />
                                </div>
                                <div className="space-y-2">
                                <Label htmlFor="location">Last Known Location</Label>
                                <Input
                                    id="location"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="e.g., Campus Library, 3rd Floor"
                                />
                                </div>
                                <div className="space-y-2">
                                <Label htmlFor="contactPhone">Contact Phone Number</Label>
                                <Input
                                    id="contactPhone"
                                    type="tel"
                                    value={contactPhone}
                                    onChange={(e) => setContactPhone(e.target.value)}
                                    placeholder="e.g., 555-123-4567"
                                />
                                </div>
                                <div className="space-y-2">
                                <Label htmlFor="image">Image (Optional)</Label>
                                <Input id="image" type="file" onChange={handleImageChange} accept="image/*" className="text-sm file:text-foreground"/>
                                {imagePreview && (
                                    <div className="mt-2 relative aspect-video w-full rounded-md overflow-hidden border">
                                        <Image src={imagePreview} alt="Preview of uploaded item" fill objectFit="cover" />
                                    </div>
                                )}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full" disabled={submitting}>
                                {submitting ? 'Submitting...' : 'Submit Report'}
                                </Button>
                            </CardFooter>
                            </form>
                        </Card>
                        </div>

                        <div className="lg:col-span-2">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-semibold font-headline">Recently Reported Items</h2>
                                {searchQuery && (
                                    <p className="text-sm text-muted-foreground">Filtering for &quot;{searchQuery}&quot;</p>
                                )}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredItems.map((item) => (
                            <Card key={item.id} className="flex flex-col">
                                <CardHeader className="p-0">
                                <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
                                    {item.image ? (
                                        <Image
                                            src={item.image.replace(/seed\/\w+\//, `seed/${item.status}${item.id}/`)}
                                            alt={item.name}
                                            fill
                                            objectFit="cover"
                                            data-ai-hint={item.status === 'Lost' ? 'lost item' : 'found item'}
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-muted">
                                            <Package className="h-12 w-12 text-muted-foreground" />
                                        </div>
                                    )}
                                </div>
                                </CardHeader>
                                <CardContent className="p-4 flex-grow">
                                <div className="flex items-center justify-between mb-2">
                                    <CardTitle className="text-lg">
                                    {item.name}
                                    </CardTitle>
                                    <Badge variant={item.status === 'Found' ? 'default' : 'destructive'} className="text-xs">
                                        {item.status === 'Found' ? <PackageCheck className="mr-1 h-3 w-3" /> : <Package className="mr-1 h-3 w-3" />}
                                        {item.status}
                                    </Badge>
                                </div>
                                <CardDescription className="text-sm line-clamp-2">{item.description}</CardDescription>
                                <p className="text-xs text-muted-foreground mt-2">
                                    <span className="font-semibold">Location:</span> {item.location}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1 flex items-center">
                                    <Phone className="mr-1.5 h-3 w-3" />
                                    <span className="font-semibold">Contact:</span>&nbsp;{item.contactPhone}
                                </p>
                                </CardContent>
                                <CardFooter className="flex justify-between items-center text-xs text-muted-foreground p-4 pt-0">
                                    <p className="flex-shrink-0">
                                    Reported: {isClient ? item.reportedAt.toLocaleDateString() : '...'}
                                    </p>
                                    <div className="flex items-center gap-1">
                                        <Button variant="outline" size="sm" onClick={() => handleStatusChange(item.id)}>
                                        {item.status === 'Lost' ? 'Mark as Found' : 'Mark as Lost'}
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
                                                        This action cannot be undone. This will permanently delete this item report.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDeleteItem(item.id)}>Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </CardFooter>
                            </Card>
                            ))}
                        </div>
                        {filteredItems.length === 0 && (
                            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-16 text-center">
                                <Package className="h-12 w-12 text-muted-foreground" />
                                <h3 className="mt-4 text-lg font-semibold">{searchQuery ? 'No Matching Items' : 'No Items Reported Yet'}</h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {searchQuery ? 'Try a different search term.' : 'Be the first to report a lost or found item.'}
                                </p>
                            </div>
                        )}
                        </div>
                    </div>
                </div>
            </main>
            <ChatbotFAB />
        </SidebarInset>
    </SidebarProvider>
  );
}
    

    
